"use client";

import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [nid, setNid] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCreateAsset = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/booking/create", { method: "POST" });
      if (!res.ok) throw new Error("Failed to create asset");
      const data = await res.json();
      setNid(data.nid);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">📦 Receipt Timeline</h1>
          <p className="text-gray-600 mb-8">ERC-7053 Commits on Numbers Protocol</p>

          <div className="space-y-6">
            {/* Create Asset Section */}
            <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
              <h2 className="text-2xl font-semibold text-gray-700 mb-4">1. Create Asset</h2>
              <p className="text-gray-600 mb-4">Create a new Nid for tracking lifecycle events.</p>
              <button
                onClick={handleCreateAsset}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-2 px-4 rounded"
              >
                {loading ? "Creating..." : "Create New Asset (Nid)"}
              </button>

              {error && <p className="text-red-600 mt-4">{error}</p>}

              {nid && (
                <div className="mt-4 p-4 bg-green-50 border border-green-300 rounded">
                  <p className="text-green-800 font-mono break-all">
                    <strong>Nid:</strong> {nid}
                  </p>
                  <p className="text-gray-600 text-sm mt-2">
                    ✓ Asset created successfully. View timeline or add events.
                  </p>
                  <div className="flex gap-2 mt-4">
                    <Link
                      href={`/${nid}`}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded text-center"
                    >
                      View Timeline
                    </Link>
                    <Link
                      href={`/${nid}?demo=true`}
                      className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded text-center"
                    >
                      Demo Events
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Demo Section */}
            <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
              <h2 className="text-2xl font-semibold text-gray-700 mb-4">2. Quick Demo</h2>
              <p className="text-gray-600 mb-4">
                View pre-loaded timelines with sample events.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  href="/demo/property"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded text-center"
                >
                  Property Rental Demo
                </Link>
                <Link
                  href="/demo/gpu"
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded text-center"
                >
                  GPU Job Demo
                </Link>
              </div>
            </div>

            {/* Info Section */}
            <div className="border border-gray-200 rounded-lg p-6 bg-blue-50">
              <h3 className="font-semibold text-gray-800 mb-2">🧱 About This MVP</h3>
              <ul className="text-gray-700 text-sm space-y-2">
                <li>✓ Creates assets (Nids) on Numbers Protocol</li>
                <li>✓ Logs events as ERC-7053 commits</li>
                <li>✓ Displays timeline sorted by sequence/timestamp</li>
                <li>✓ Supports property rental & GPU job receipts</li>
                <li>✓ Idempotent commits via sha256 keys</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
