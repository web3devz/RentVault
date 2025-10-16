'use client';

import Link from 'next/link';
import { Lock, FileText, Home, Users, TrendingUp, CheckCircle } from 'lucide-react';

export default function RentVaultLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Navigation */}
      <nav className="border-b border-slate-800 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition">
            <span className="text-sm font-semibold">← Back to Timeline</span>
          </Link>
          <div className="flex items-center gap-2">
            <Lock className="w-8 h-8 text-blue-400" />
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">RentVault</span>
          </div>
          <div className="w-40"></div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-2 rounded-full bg-blue-900/30 border border-blue-500/50 mb-6">
            <span className="text-sm text-blue-300">� Immutable Rental Records</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Secure Your
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Rental History</span>
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Create permanent, verifiable records of your rental events. Protect yourself from disputes with immutable documentation.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/rent/dashboard" className="px-8 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 font-semibold transition">
              Get Started →
            </Link>
            <button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-3 rounded-lg border border-slate-400 hover:bg-slate-700/50 font-semibold transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Core Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Lock, title: 'Tamper-Proof Records', desc: 'Events cannot be altered once recorded' },
              { icon: FileText, title: 'Complete History', desc: 'Full timeline of all rental events' },
              { icon: Home, title: 'Property Tracking', desc: 'Monitor multiple properties easily' },
              { icon: Users, title: 'Multi-User Support', desc: 'Landlords and tenants portal' },
              { icon: TrendingUp, title: 'Transparent Proof', desc: 'Instant verification and validation' },
              { icon: CheckCircle, title: 'Legal Ready', desc: 'Documentation for disputes and courts' },
            ].map((item, i) => (
              <div key={i} className="p-6 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-blue-500/50 hover:bg-slate-700/50 transition">
                <item.icon className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-slate-800/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">How It Works</h2>
          <div className="space-y-6">
            {[
              { num: 1, title: 'Create Event', desc: 'Record rental event details (booking, check-in, inspection, check-out)' },
              { num: 2, title: 'Add Details', desc: 'Include all relevant metadata and documentation' },
              { num: 3, title: 'Secure Record', desc: 'Event is cryptographically sealed and stored' },
              { num: 4, title: 'Permanent Proof', desc: 'Generate immutable record for verification' },
              { num: 5, title: 'Access Anytime', desc: 'View history and proof whenever you need' },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-500/20 border border-blue-500/50 flex-shrink-0">
                  <span className="text-blue-400 font-bold">{item.num}</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-slate-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-4 bg-slate-800/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Perfect For</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-lg bg-slate-800/50 border border-slate-700">
              <h3 className="text-2xl font-bold mb-4 text-blue-400">For Landlords</h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Complete rental event documentation</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Proof for dispute resolution</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Professional property management</span>
                </li>
              </ul>
            </div>
            <div className="p-8 rounded-lg bg-slate-800/50 border border-slate-700">
              <h3 className="text-2xl font-bold mb-4 text-cyan-400">For Tenants</h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Protect against false claims</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Verified condition records</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>Deposit security proof</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Secure Your Rentals?</h2>
          <p className="text-xl text-slate-300 mb-8">Start creating permanent records today</p>
          <Link href="/rent/dashboard" className="inline-block px-8 py-4 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 font-semibold transition text-lg">
            Open Dashboard →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center text-slate-400">
          <p>&copy; 2025 RentVault. Secure rental records made simple.</p>
        </div>
      </footer>
    </div>
  );
}
