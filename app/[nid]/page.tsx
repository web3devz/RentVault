"use client";

import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CommitRecord } from "@/lib/types";

interface TimelineData {
  nid: string;
  commits: CommitRecord[];
  count: number;
}

export default function Timeline() {
  const params = useParams();
  const searchParams = useSearchParams();
  const nid = params.nid as string;
  const demoMode = searchParams.get("demo") === "true";

  const [data, setData] = useState<TimelineData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [eventForm, setEventForm] = useState({
    actionName: "",
    recordType: "rental-booking" as "rental-booking" | "gpu-job",
    bookingId: "",
    jobId: "",
    metadata: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchTimeline();
  }, [nid]);

  const fetchTimeline = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/booking/timeline?nid=${nid}`);
      if (!res.ok) throw new Error("Failed to fetch timeline");
      const result = await res.json();
      setData(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventForm.actionName) {
      alert("Please select an action");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        nid,
        actionName: eventForm.actionName,
        recordType: eventForm.recordType,
        bookingId: eventForm.bookingId || undefined,
        jobId: eventForm.jobId || undefined,
        sequence: (data?.count || 0) + 1,
        metadata: eventForm.metadata ? JSON.parse(eventForm.metadata) : undefined,
      };

      const res = await fetch("/api/booking/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to commit event");

      setEventForm({ actionName: "", recordType: "rental-booking", bookingId: "", jobId: "", metadata: "" });
      await fetchTimeline();
      alert("✓ Event committed successfully!");
    } catch (err: any) {
      alert(`Error: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  const rentalActions = ["BookingCreated", "CheckInConfirmed", "InspectionLogged", "CheckOutConfirmed", "CaseClosed"];
  const gpuActions = ["JobSubmitted", "JobCompleted"];

  const currentActions =
    eventForm.recordType === "rental-booking" ? rentalActions : gpuActions;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 flex items-center justify-center">
        <p className="text-gray-600 text-lg">Loading timeline...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">📜 Timeline</h1>
            <p className="text-gray-600 font-mono text-sm mt-2">Nid: {nid}</p>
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
          {/* Timeline Events */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                Events ({data?.count || 0})
              </h2>

              {!data || data.commits.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No events yet. Add one below.</p>
              ) : (
                <div className="space-y-4">
                  {data.commits.map((commit, idx) => {
                    const txHash = commit.transaction || commit.transactionHash;
                    const explorerUrl = `https://verify.numbersprotocol.io/asset-profile/${txHash}`;
                    return (
                      <div
                        key={idx}
                        className="border-l-4 border-blue-500 pl-4 py-2 hover:bg-blue-50 transition"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-bold text-gray-800">
                              {commit.payload?.actionName || commit.actionName}
                            </h3>
                            <p className="text-sm text-gray-600 mt-1">
                              Sequence: {commit.payload?.sequence || commit.sequenceNumber || idx + 1}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {new Date((commit.payload?.ts || commit.timestamp) * 1000).toLocaleString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <a
                              href={explorerUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-blue-600 hover:text-blue-800 font-mono break-all max-w-xs underline"
                            >
                              TX: {txHash?.substring(0, 16)}...
                            </a>
                          </div>
                        </div>

                        {commit.payload?.metadata && (
                          <div className="mt-2 text-xs bg-gray-50 p-2 rounded text-gray-600 break-words">
                            {JSON.stringify(commit.payload.metadata, null, 2)}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Add Event Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">➕ Add Event</h3>

              <form onSubmit={handleSubmitEvent} className="space-y-4">
                {/* Record Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Record Type
                  </label>
                  <select
                    value={eventForm.recordType}
                    onChange={(e) =>
                      setEventForm({
                        ...eventForm,
                        recordType: e.target.value as "rental-booking" | "gpu-job",
                        actionName: "", // Reset action when type changes
                      })
                    }
                    className="w-full border border-gray-300 rounded px-3 py-2 text-gray-700"
                  >
                    <option value="rental-booking">Property Rental</option>
                    <option value="gpu-job">GPU Job</option>
                  </select>
                </div>

                {/* Action Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Action
                  </label>
                  <select
                    value={eventForm.actionName}
                    onChange={(e) => setEventForm({ ...eventForm, actionName: e.target.value })}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-gray-700"
                  >
                    <option value="">-- Select Action --</option>
                    {currentActions.map((action) => (
                      <option key={action} value={action}>
                        {action}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Booking/Job ID */}
                {eventForm.recordType === "rental-booking" ? (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Booking ID
                    </label>
                    <input
                      type="text"
                      value={eventForm.bookingId}
                      onChange={(e) =>
                        setEventForm({ ...eventForm, bookingId: e.target.value })
                      }
                      placeholder="booking-001"
                      className="w-full border border-gray-300 rounded px-3 py-2 text-gray-700"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Job ID
                    </label>
                    <input
                      type="text"
                      value={eventForm.jobId}
                      onChange={(e) => setEventForm({ ...eventForm, jobId: e.target.value })}
                      placeholder="job-001"
                      className="w-full border border-gray-300 rounded px-3 py-2 text-gray-700"
                    />
                  </div>
                )}

                {/* Metadata (optional) */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Metadata (JSON, optional)
                  </label>
                  <textarea
                    value={eventForm.metadata}
                    onChange={(e) => setEventForm({ ...eventForm, metadata: e.target.value })}
                    placeholder='{"key": "value"}'
                    rows={3}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-gray-700 text-xs font-mono"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting || !eventForm.actionName}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded"
                >
                  {submitting ? "Committing..." : "Commit Event"}
                </button>
              </form>

              {/* Quick Actions for Demo */}
              {demoMode && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-600 mb-3">🎬 Demo: Quick Events</p>
                  <div className="space-y-2">
                    {eventForm.recordType === "rental-booking" ? (
                      <>
                        {["BookingCreated", "CheckInConfirmed", "CheckOutConfirmed"].map((action) => (
                          <button
                            key={action}
                            onClick={() =>
                              setEventForm({ ...eventForm, actionName: action })
                            }
                            className="w-full text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 py-1 px-2 rounded"
                          >
                            {action}
                          </button>
                        ))}
                      </>
                    ) : (
                      <>
                        {["JobSubmitted", "JobCompleted"].map((action) => (
                          <button
                            key={action}
                            onClick={() =>
                              setEventForm({ ...eventForm, actionName: action })
                            }
                            className="w-full text-xs bg-purple-100 hover:bg-purple-200 text-purple-700 py-1 px-2 rounded"
                          >
                            {action}
                          </button>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
