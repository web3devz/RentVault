"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowRight, CheckCircle2, Lock, Zap, Eye, BarChart3, Shield } from "lucide-react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden">
      {/* Animated background blobs */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/2 -right-4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-slate-900/95 backdrop-blur-md border-b border-slate-800"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center group-hover:shadow-lg group-hover:shadow-blue-500/50 transition-shadow">
              <Zap size={24} className="text-white" />
            </div>
            <span className="text-2xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Timeline
            </span>
          </Link>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#features" className="hover:text-blue-400 transition">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-blue-400 transition">
              How It Works
            </a>
            <a href="#pricing" className="hover:text-blue-400 transition">
              Use Cases
            </a>
            <Link
              href="/rent/dashboard"
              className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 rounded-lg font-semibold transition transform hover:scale-105"
            >
              RentVault
            </Link>
            <Link
              href="/demo/property"
              className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold transition transform hover:scale-105"
            >
              Launch App
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-40 pb-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left side */}
            <div className="space-y-8 animate-fadeInUp">
              <div className="space-y-4">
                <div className="inline-block px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full text-sm text-blue-400 hover:border-blue-500 transition cursor-pointer">
                  ⚡ ERC-7053 Powered by Numbers Protocol
                </div>
                <h1 className="text-6xl md:text-7xl font-black leading-tight">
                  Immutable Event{" "}
                  <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    Timeline
                  </span>
                </h1>
                <p className="text-xl text-slate-400 leading-relaxed">
                  Record every critical event on blockchain with Numbers Protocol. 
                  Get permanent, verifiable, transparent proof for property rentals, job tracking, and beyond.
                </p>
              </div>

              <div className="flex gap-4 flex-wrap">
                <Link
                  href="/demo/property"
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-xl font-bold flex items-center gap-2 transition transform hover:scale-105 shadow-lg shadow-blue-500/50"
                >
                  Start Demo <ArrowRight size={20} />
                </Link>
                <button className="px-8 py-4 border-2 border-slate-600 hover:border-blue-500 rounded-xl font-bold transition hover:bg-slate-800/50">
                  Watch Demo
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8">
                {[
                  { value: "100%", label: "On-Chain" },
                  { value: "ERC-7053", label: "Standard" },
                  { value: "∞", label: "Immutable" },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="p-4 bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-xl hover:border-blue-500/50 transition hover:bg-slate-800/70"
                  >
                    <div className="text-2xl font-bold text-blue-400">
                      {stat.value}
                    </div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side - Interactive demo preview */}
            <div className="relative hidden md:block animate-fadeInDown">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-20"></div>
              <div className="relative bg-gradient-to-b from-slate-800/80 to-slate-900/80 border border-slate-700/50 rounded-2xl p-8 backdrop-blur">
                <div className="space-y-4">
                  {[
                    { icon: "📅", text: "Booking Created", status: "✓", time: "Now" },
                    { icon: "🔑", text: "Check-In Confirmed", status: "✓", time: "-5m" },
                    { icon: "🔍", text: "Inspection Logged", status: "✓", time: "-15m" },
                    { icon: "🚪", text: "Check-Out Ready", status: "⏳", time: "Pending" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 p-4 bg-slate-700/30 hover:bg-slate-700/50 border border-slate-700/50 rounded-xl transition transform hover:translate-x-2"
                    >
                      <span className="text-3xl">{item.icon}</span>
                      <div className="flex-1">
                        <div className="font-semibold">{item.text}</div>
                        <div className="text-sm text-slate-400">{item.time}</div>
                      </div>
                      <span
                        className={`text-lg font-bold ${
                          item.status === "✓"
                            ? "text-green-400"
                            : "text-yellow-400"
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-slate-700/50 flex items-center gap-2 text-sm text-slate-400">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  All events verified on Numbers Mainnet
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-32 px-4 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-4">
              Why Choose Timeline?
            </h2>
            <p className="text-xl text-slate-400">
              Built on Numbers Protocol for transparency, security, and compliance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Lock className="w-12 h-12" />,
                color: "from-blue-500 to-blue-600",
                title: "Permanent Record",
                desc: "Every event immutably stored on blockchain. Cannot be altered, deleted, or denied.",
              },
              {
                icon: <Eye className="w-12 h-12" />,
                color: "from-purple-500 to-purple-600",
                title: "Complete Transparency",
                desc: "All events publicly verifiable with transaction hashes and asset NIDs on explorer.",
              },
              {
                icon: <CheckCircle2 className="w-12 h-12" />,
                color: "from-pink-500 to-pink-600",
                title: "ERC-7053 Standard",
                desc: "Follows international blockchain receipt standard for legal compliance.",
              },
              {
                icon: <BarChart3 className="w-12 h-12" />,
                color: "from-green-500 to-green-600",
                title: "Timeline Analytics",
                desc: "Track progression of events with detailed metadata and timestamps.",
              },
              {
                icon: <Shield className="w-12 h-12" />,
                color: "from-orange-500 to-orange-600",
                title: "Dispute Resolution",
                desc: "Immutable proof helps resolve disputes with verifiable evidence.",
              },
              {
                icon: <Zap className="w-12 h-12" />,
                color: "from-red-500 to-red-600",
                title: "Instant Verification",
                desc: "Share NID for anyone to verify the complete event history.",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group p-8 bg-slate-800/50 border border-slate-700 rounded-2xl hover:border-slate-600 transition transform hover:-translate-y-2 hover:bg-slate-800/70"
              >
                <div className={`mb-6 inline-block p-3 bg-gradient-to-r ${feature.color} rounded-xl text-white group-hover:scale-110 transition`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative z-10 py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-center mb-20">
            Simple 3-Step Process
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                num: 1,
                title: "Create Event",
                desc: "Fill in event details with rich metadata",
                color: "from-blue-500 to-blue-600",
              },
              {
                num: 2,
                title: "Commit to Blockchain",
                desc: "Numbers Protocol records it immutably",
                color: "from-purple-500 to-purple-600",
              },
              {
                num: 3,
                title: "Verify Anywhere",
                desc: "Share NID for transparent verification",
                color: "from-pink-500 to-pink-600",
              },
            ].map((step, i) => (
              <div key={i} className="relative group">
                <div className="text-center space-y-4">
                  <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r ${step.color} rounded-2xl font-black text-3xl group-hover:scale-110 transition`}>
                    {step.num}
                  </div>
                  <h3 className="text-2xl font-bold">{step.title}</h3>
                  <p className="text-slate-400 text-lg">{step.desc}</p>
                </div>
                {i < 2 && (
                  <div className="absolute top-12 -right-6 hidden md:block">
                    <ArrowRight className="w-10 h-10 text-slate-600 group-hover:text-blue-500 transition" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases / Pricing */}
      <section id="pricing" className="relative z-10 py-32 px-4 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black text-center mb-20">
            Perfect For
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                title: "🏠 Property Rentals",
                desc: "Track booking creation, check-ins, inspections, and check-outs with immutable proof.",
                features: ["Multi-party verification", "Dispute resolution", "Deposit tracking", "Inspection records"],
                link: "/demo/property",
              },
              {
                title: "💻 GPU Job Tracking",
                desc: "Record compute job progression with verifiable timestamps and completion proof.",
                features: ["Job lifecycle tracking", "Payment verification", "Performance metrics", "Dispute proof"],
                link: "/demo/gpu",
              },
            ].map((useCase, i) => (
              <Link key={i} href={useCase.link}>
                <div className="group p-10 bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-2xl hover:border-slate-600 transition transform hover:-translate-y-2 cursor-pointer">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-500 group-hover:bg-clip-text transition">
                    {useCase.title}
                  </h3>
                  <p className="text-slate-400 mb-6">{useCase.desc}</p>
                  <ul className="space-y-3 mb-8">
                    {useCase.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-3 text-slate-300">
                        <CheckCircle2 size={20} className="text-green-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="inline-flex items-center gap-2 text-blue-400 group-hover:translate-x-2 transition">
                    Launch Demo <ArrowRight size={20} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-32 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
            <div className="relative bg-gradient-to-r from-blue-900/40 to-purple-900/40 border border-blue-700/50 rounded-2xl p-16 text-center">
              <h2 className="text-5xl font-black mb-4">Ready to Get Started?</h2>
              <p className="text-xl text-slate-300 mb-12">
                Choose your use case and start recording immutable events today
              </p>
              <div className="flex flex-col md:flex-row gap-6 justify-center">
                <Link
                  href="/rent/dashboard"
                  className="px-10 py-4 bg-emerald-600 hover:bg-emerald-700 rounded-xl font-bold transition transform hover:scale-105 text-lg flex items-center justify-center gap-2"
                >
                  🏠 RentVault (Rental Events)
                </Link>
                <Link
                  href="/demo/property"
                  className="px-10 py-4 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition transform hover:scale-105 text-lg"
                >
                  Property Rental →
                </Link>
                <Link
                  href="/demo/gpu"
                  className="px-10 py-4 bg-purple-600 hover:bg-purple-700 rounded-xl font-bold transition transform hover:scale-105 text-lg"
                >
                  GPU Job Tracking →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800 py-12 px-4 mt-12 bg-gradient-to-b from-slate-900/50 to-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Zap size={24} className="text-blue-400" />
                <span className="text-xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Timeline
                </span>
              </div>
              <p className="text-slate-400">
                Immutable event timeline on blockchain
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#features" className="hover:text-white transition">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition">How It Works</a></li>
                <li><a href="#pricing" className="hover:text-white transition">Use Cases</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Docs</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition">API Docs</a></li>
                <li><a href="#" className="hover:text-white transition">GitHub</a></li>
                <li><a href="#" className="hover:text-white transition">Examples</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Community</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition">Discord</a></li>
                <li><a href="#" className="hover:text-white transition">GitHub</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 flex justify-between items-center text-slate-400 text-sm">
            <div>© 2025 Timeline. Built with Numbers Protocol & ERC-7053.</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition">Privacy</a>
              <a href="#" className="hover:text-white transition">Terms</a>
              <a href="#" className="hover:text-white transition">Contact</a>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInDown {
          animation: fadeInDown 0.8s ease-out 0.2s both;
        }
      `}</style>
    </div>
  );
}
