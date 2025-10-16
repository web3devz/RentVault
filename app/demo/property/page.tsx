"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CommitRecord } from "@/lib/types";

interface TimelineData {
  nid: string;
  commits: CommitRecord[];
  count: number;
}

export default function PropertyDemo() {
  const [nid, setNid] = useState("");
  const [data, setData] = useState<TimelineData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    createAndPopulateDemo();
  }, []);

  const createAndPopulateDemo = async () => {
    try {
      // Create asset
      const createRes = await fetch("/api/booking/create", { method: "POST" });
      if (!createRes.ok) throw new Error("Failed to create asset");
      const asset = await createRes.json();
      setNid(asset.nid);

      // Add events
      const events = [
        { actionName: "BookingCreated", bookingId: "BOOK-2025-001", metadata: { guestName: "Alice Johnson", checkIn: "2025-10-20", checkOut: "2025-10-25" } },
        { actionName: "CheckInConfirmed", bookingId: "BOOK-2025-001", metadata: { confirmedBy: "Bob Smith", keyCode: "1234" } },
        { actionName: "InspectionLogged", bookingId: "BOOK-2025-001", metadata: { inspectorId: "INS-001", condition: "Good", notes: "Property clean, no damages" } },
        { actionName: "CheckOutConfirmed", bookingId: "BOOK-2025-001", metadata: { cleanlinessScore: 9, damagesReported: "None" } },
      ];

      for (let i = 0; i < events.length; i++) {
        await fetch("/api/booking/event", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nid: asset.nid,
            actionName: events[i].actionName,
            recordType: "rental-booking",
            bookingId: events[i].bookingId,
            sequence: i + 1,
            metadata: events[i].metadata,
          }),
        });
      }

      // Fetch updated timeline
      const timelineRes = await fetch(`/api/booking/timeline?nid=${asset.nid}`);
      const timeline = await timelineRes.json();
      setData(timeline);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg">Setting up demo...</p>
          <div className="mt-4 inline-block">
            <div className="animate-spin h-8 w-8 border-4 border-green-600 border-t-transparent rounded-full"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">🏠 Property Rental Receipt</h1>
            <p className="text-gray-600 mt-2">Demo: Booking lifecycle events</p>
          </div>
          <Link
            href="/"
            className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
          >
            ← Back
          </Link>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-8">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Details */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Booking Details</h3>
              <div className="space-y-3 text-sm text-gray-700">
                <p>
                  <strong>Booking ID:</strong> BOOK-2025-001
                </p>
                <p>
                  <strong>Guest:</strong> Alice Johnson
                </p>
                <p>
                  <strong>Check-in:</strong> Oct 20, 2025
                </p>
                <p>
                  <strong>Check-out:</strong> Oct 25, 2025
                </p>
                <p>
                  <strong>Duration:</strong> 5 nights
                </p>
                <hr className="my-3" />
                <p className="text-xs text-gray-500">
                  <strong>Nid:</strong>
                  <br />
                  {nid}
                </p>
              </div>

              {nid && (
                <Link
                  href={`/${nid}`}
                  className="w-full mt-4 block text-center bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                >
                  View Full Timeline
                </Link>
              )}
            </div>
          </div>

          {/* Timeline */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                Event Timeline ({data?.count || 0})
              </h2>

              {!data || data.commits.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Loading events...</p>
              ) : (
                <div className="space-y-4">
                  {data.commits.map((commit, idx) => (
                    <div
                      key={idx}
                      className="border-l-4 border-green-500 pl-4 py-3 hover:bg-green-50 transition"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-bold text-gray-800 text-lg">
                            {commit.payload?.actionName || commit.actionName}
                          </h3>
                          <p className="text-xs text-gray-500 mt-2">
                            {new Date((commit.payload?.ts || commit.timestamp) * 1000).toLocaleString()}
                          </p>
                        </div>
                        <div className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm font-semibold">
                          #{commit.payload?.sequence || idx + 1}
                        </div>
                      </div>

                      {commit.payload?.metadata && (
                        <div className="mt-3 text-sm bg-gray-50 p-3 rounded text-gray-600">
                          {Object.entries(commit.payload.metadata).map(([key, value]) => (
                            <p key={key}>
                              <strong>{key}:</strong> {String(value)}
                            </p>
                          ))}
                        </div>
                      )}

                      <p className="text-xs text-gray-400 mt-2 font-mono break-all">
                        TX: {commit.transactionHash}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
