'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Shield, LogOut, Home, Send, Clock, ArrowLeft, Lock } from 'lucide-react';

interface Event {
  eventType: string;
  bookingId: string;
  propertyId: string;
  actor: string;
  occurredAt: string;
  metadata: any;
  captureTxHash?: string;
  captureNid?: string;
}

interface TimelineEvent {
  id: string;
  eventType: string;
  bookingId: string;
  propertyId: string;
  actor: string;
  occurredAt: string;
  metadata: any;
  status?: string;
  nid?: string;
  txHash?: string;
}

const EVENT_TYPES = ['BookingCreated', 'CheckInConfirmed', 'InspectionLogged', 'CheckOutConfirmed'];

const SAMPLE_DATA = {
  landlord: {
    BookingCreated: {
      propertyName: 'Modern Apartment',
      propertyAddress: '123 Main Street',
      tenantName: 'John Doe',
      tenantEmail: 'john@email.com',
      rentAmount: '1500',
      depositAmount: '500'
    },
    CheckInConfirmed: {
      keysReceived: 2,
      accessCards: 1,
      propertyCondition: 'Good',
      utilitiesMeters: { electric: '5000', water: '3000' }
    },
    InspectionLogged: {
      findings: 'Property condition good',
      issues: ['Minor kitchen faucet wear'],
      rating: '8/10'
    },
    CheckOutConfirmed: {
      keysReturned: 2,
      depositsApproved: true,
      finalCondition: 'Good',
      damages: 'None'
    }
  },
  tenant: {
    CheckInConfirmed: {
      keysReceived: true,
      keysCount: 2,
      conditionCheck: 'Excellent',
      notes: 'Property in great condition'
    },
    InspectionLogged: {
      damageReported: false,
      observations: 'All working well'
    },
    CheckOutConfirmed: {
      keysReturned: true,
      cleaningDone: true,
      forwarding: 'Your new address'
    }
  }
};


export default function ProofsyDashboard() {
  const [userRole, setUserRole] = useState<'landlord' | 'tenant' | null>(null);
  const [eventType, setEventType] = useState('BookingCreated');
  const [propertyId, setPropertyId] = useState('prop_downtown_001');
  const [bookingId, setBookingId] = useState(`booking_${Date.now()}`);
  const [actor, setActor] = useState('0x51130dB91B91377A24d6Ebeb2a5fC02748b53ce1');
  const [occurredAt, setOccurredAt] = useState(new Date().toISOString().slice(0, 16));
  const [metadata, setMetadata] = useState('{}');
  const [timeline, setTimeline] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [selectedTimelineBookingId, setSelectedTimelineBookingId] = useState('');

  const applyPredefinedData = (type: string) => {
    if (!userRole) return;
    const data = (SAMPLE_DATA[userRole] as any)[type];
    if (data) {
      setMetadata(JSON.stringify(data, null, 2));
    }
  };

  const handleSubmitEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      let metadataObj = {};
      try {
        metadataObj = JSON.parse(metadata);
      } catch (err) {
        setMessage('❌ Invalid JSON in metadata');
        setLoading(false);
        return;
      }

      const eventPayload = {
        actionName: eventType,
        recordType: 'rental-booking' as const,
        bookingId,
        propertyId,
        sequence: 1,
        metadata: metadataObj
      };

      const response = await fetch('/api/booking/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(eventPayload)
      });

      const result = await response.json();

      if (response.ok) {
        setMessage(`✅ Event submitted! NID: ${result.captureNid || 'pending'}`);
        loadTimeline(bookingId);
      } else {
        setMessage(`❌ ${result.error || 'Submission failed'}`);
      }
    } catch (error) {
      setMessage(`❌ Error: ${(error as Error).message}`);
    } finally {
      setLoading(false);
    }
  };

  const loadTimeline = async (bid: string) => {
    try {
      const response = await fetch(`/api/booking/timeline?bookingId=${bid}`);
      const data = await response.json();
      setTimeline(data.events || []);
    } catch (error) {
      console.error('Failed to load timeline:', error);
    }
  };

  if (!userRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
        <nav className="border-b border-slate-800 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-2">
            <Link href="/rent" className="hover:opacity-80 transition">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <Lock className="w-8 h-8 text-blue-400" />
            <span className="text-2xl font-bold">RentVault</span>
          </div>
        </nav>

        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="max-w-md w-full">
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-8 text-center">Welcome</h2>
              <p className="text-slate-400 text-center mb-8">Select your role</p>

              <div className="space-y-4">
                <button
                  onClick={() => setUserRole('landlord')}
                  className="w-full p-6 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 hover:from-blue-500 hover:to-blue-700 transition border border-blue-500/50"
                >
                  <div className="text-3xl mb-2">🏢</div>
                  <h3 className="font-bold text-lg">I'm a Landlord</h3>
                  <p className="text-sm text-blue-100">Manage properties & events</p>
                </button>

                <button
                  onClick={() => setUserRole('tenant')}
                  className="w-full p-6 rounded-lg bg-gradient-to-br from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 transition border border-purple-500/50"
                >
                  <div className="text-3xl mb-2">👤</div>
                  <h3 className="font-bold text-lg">I'm a Tenant</h3>
                  <p className="text-sm text-purple-100">Report & document events</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <nav className="border-b border-slate-700 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Lock className="w-8 h-8 text-blue-400" />
                <span className="text-2xl font-bold">RentVault</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-blue-900/50 border border-blue-500/50 text-sm text-blue-300">
                {userRole === 'landlord' ? '🏢 Landlord' : '👤 Tenant'}
              </span>
            </div>
            <button
              onClick={() => setUserRole(null)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition"
            >
              <LogOut className="w-4 h-4" />
              Switch Role
            </button>
          </div>
        </nav>      <div className="max-w-6xl mx-auto px-6 py-12">
        {message && (
          <div
            className={`mb-6 p-4 rounded-lg border ${
              message.includes('✅')
                ? 'bg-green-900/30 border-green-500/50 text-green-300'
                : 'bg-red-900/30 border-red-500/50 text-red-300'
            }`}
          >
            {message}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8">
          {/* Event Form */}
          <div className="md:col-span-2">
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Send className="w-6 h-6 text-blue-400" />
                Submit Event
              </h2>

              <form onSubmit={handleSubmitEvent} className="space-y-6">
                {/* Event Type */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Event Type</label>
                  <select
                    value={eventType}
                    onChange={(e) => {
                      setEventType(e.target.value);
                      setMetadata('{}');
                    }}
                    className="w-full px-4 py-2 rounded-lg bg-slate-700 border border-slate-600 hover:border-blue-500 focus:border-blue-500 outline-none transition"
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type === 'BookingCreated'
                          ? '📋 Booking Created'
                          : type === 'CheckInConfirmed'
                            ? '🔑 Check-In Confirmed'
                            : type === 'InspectionLogged'
                              ? '🔍 Inspection Logged'
                              : '🚪 Check-Out Confirmed'}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => applyPredefinedData(eventType)}
                    className="mt-2 w-full px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition text-sm font-semibold"
                  >
                    Load Sample Data
                  </button>
                </div>

                {/* Booking ID */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Booking ID</label>
                  <input
                    type="text"
                    value={bookingId}
                    onChange={(e) => setBookingId(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-slate-700 border border-slate-600 hover:border-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="booking_001"
                  />
                </div>

                {/* Property ID */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Property ID</label>
                  <input
                    type="text"
                    value={propertyId}
                    onChange={(e) => setPropertyId(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-slate-700 border border-slate-600 hover:border-blue-500 focus:border-blue-500 outline-none transition"
                    placeholder="prop_001"
                  />
                </div>

                {/* Actor (Wallet) */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Actor (Wallet Address)</label>
                  <input
                    type="text"
                    value={actor}
                    onChange={(e) => setActor(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-slate-700 border border-slate-600 hover:border-blue-500 focus:border-blue-500 outline-none transition font-mono text-sm"
                    placeholder="0x..."
                  />
                </div>

                {/* Occurred At */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Occurred At</label>
                  <input
                    type="datetime-local"
                    value={occurredAt}
                    onChange={(e) => setOccurredAt(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-slate-700 border border-slate-600 hover:border-blue-500 focus:border-blue-500 outline-none transition"
                  />
                </div>

                {/* Metadata */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Metadata (JSON)</label>
                  <textarea
                    value={metadata}
                    onChange={(e) => setMetadata(e.target.value)}
                    rows={8}
                    className="w-full px-4 py-2 rounded-lg bg-slate-700 border border-slate-600 hover:border-blue-500 focus:border-blue-500 outline-none transition font-mono text-sm"
                    placeholder="{}"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:from-gray-600 disabled:to-gray-600 font-bold transition flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  {loading ? 'Submitting...' : 'Submit to Blockchain'}
                </button>
              </form>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Clock className="w-6 h-6 text-blue-400" />
                Timeline
              </h2>

              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Enter Booking ID to view timeline"
                  value={selectedTimelineBookingId}
                  onChange={(e) => setSelectedTimelineBookingId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-700 border border-slate-600 text-sm"
                />
                <button
                  onClick={() => loadTimeline(selectedTimelineBookingId || bookingId)}
                  className="w-full mt-2 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition text-sm font-semibold"
                >
                  Load Timeline
                </button>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {timeline.length === 0 ? (
                  <p className="text-slate-400 text-sm">No events yet</p>
                ) : (
                  timeline.map((event, idx) => (
                    <div key={idx} className="p-4 rounded-lg bg-slate-700/50 border border-slate-600">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-green-400"></div>
                        <span className="font-semibold text-sm">{event.eventType}</span>
                      </div>
                      {event.nid && (
                        <div className="text-xs text-blue-300 font-mono break-all">
                          NID: {event.nid.slice(0, 20)}...
                        </div>
                      )}
                      {event.txHash && (
                        <div className="text-xs text-slate-400 mt-1">
                          TxHash: {event.txHash.slice(0, 16)}...
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
