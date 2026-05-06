"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  ShieldCheck,
  BarChart3,
  Users,
  Globe,
  CreditCard,
  Target
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-purple-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
              <Zap size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold font-display tracking-tight">AffiTrack</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-zinc-400 hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-zinc-400 hover:text-white transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
              Login
            </Link>
            <Link href="/register" className="px-4 py-2 bg-white text-black text-sm font-bold rounded-lg hover:bg-zinc-200 transition-all">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-32 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900/50 border border-zinc-800 rounded-full text-sm font-medium text-purple-400 backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-purple-500 animate-ping"></span>
                v2.0 Now Live: Enhanced Tracking Engine
              </div>
              <h1 className="text-6xl md:text-8xl font-bold font-display tracking-tight leading-[1] bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
                Affiliate Success, <br />
                <span className="text-purple-500">Automated.</span>
              </h1>
              <p className="text-xl text-zinc-400 max-w-xl leading-relaxed">
                The most powerful affiliate tracking ecosystem in India. Scale your brand with military-grade precision and real-time insights.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link href="/register" className="w-full sm:w-auto px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2 shadow-xl shadow-purple-500/25 group">
                  Get Started Free <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-10 w-10 rounded-full border-2 border-zinc-950 bg-zinc-800 flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" />
                    </div>
                  ))}
                  <div className="h-10 px-3 rounded-full border-2 border-zinc-950 bg-zinc-900 flex items-center justify-center text-[10px] font-bold">
                    +2k Active
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Element / Mockup */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-3xl shadow-2xl backdrop-blur-xl transform rotate-3 group-hover:rotate-0 transition-all duration-500">
                <div className="bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800/50">
                  <div className="h-8 bg-zinc-900 flex items-center px-4 gap-1.5 border-b border-zinc-800/50">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50"></div>
                  </div>
                  <div className="p-6 space-y-6">
                    <div className="flex justify-between items-end">
                      <div className="space-y-1">
                        <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Total Revenue</p>
                        <p className="text-3xl font-bold">₹8,42,100</p>
                      </div>
                      <div className="h-12 w-24 bg-emerald-500/10 rounded-lg flex items-end p-2 gap-1">
                        <div className="w-2 bg-emerald-500/40 h-[40%] rounded-t-sm"></div>
                        <div className="w-2 bg-emerald-500/40 h-[60%] rounded-t-sm"></div>
                        <div className="w-2 bg-emerald-500/40 h-[50%] rounded-t-sm"></div>
                        <div className="w-2 bg-emerald-500/40 h-[90%] rounded-t-sm"></div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800/50">
                        <p className="text-[10px] text-zinc-500 uppercase font-bold">Clicks</p>
                        <p className="text-xl font-bold">12.4k</p>
                      </div>
                      <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800/50">
                        <p className="text-[10px] text-zinc-500 uppercase font-bold">Conversions</p>
                        <p className="text-xl font-bold">3.2%</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-12 border-b border-zinc-900 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-xs font-bold text-zinc-500 uppercase tracking-widest mb-8">Trusted by scaling brands across Bharat</p>
          <div className="flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <div className="text-2xl font-black italic">SHOPFREE</div>
            <div className="text-2xl font-black italic">V-TRACK</div>
            <div className="text-2xl font-black italic">BHARAT-AI</div>
            <div className="text-2xl font-black italic">KART-PLUS</div>
            <div className="text-2xl font-black italic">Z-AFFI</div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="workflow" className="py-24 bg-zinc-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-4xl md:text-5xl font-bold">Scaling made <span className="text-purple-500">simple</span></h2>
            <p className="text-zinc-400">Launch your affiliate program in minutes, not months.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connector Line */}
            <div className="hidden md:block absolute top-[2.5rem] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>

            <div className="relative space-y-6 text-center group">
              <div className="h-20 w-20 bg-zinc-900 border border-zinc-800 rounded-3xl mx-auto flex items-center justify-center text-2xl font-bold group-hover:border-purple-500/50 group-hover:bg-purple-500/10 transition-all">1</div>
              <h3 className="text-xl font-bold">Integrate Store</h3>
              <p className="text-sm text-zinc-400">Connect your Shopify, WooCommerce, or Custom store with one line of code.</p>
            </div>
            <div className="relative space-y-6 text-center group">
              <div className="h-20 w-20 bg-zinc-900 border border-zinc-800 rounded-3xl mx-auto flex items-center justify-center text-2xl font-bold group-hover:border-purple-500/50 group-hover:bg-purple-500/10 transition-all">2</div>
              <h3 className="text-xl font-bold">Invite Marketers</h3>
              <p className="text-sm text-zinc-400">Onboard influencers and affiliates to your dedicated marketer portal.</p>
            </div>
            <div className="relative space-y-6 text-center group">
              <div className="h-20 w-20 bg-zinc-900 border border-zinc-800 rounded-3xl mx-auto flex items-center justify-center text-2xl font-bold group-hover:border-purple-500/50 group-hover:bg-purple-500/10 transition-all">3</div>
              <h3 className="text-xl font-bold">Automate Growth</h3>
              <p className="text-sm text-zinc-400">Track clicks, prevent fraud, and handle payouts automatically at scale.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 border-y border-zinc-900 bg-zinc-900/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] space-y-4 hover:border-purple-500/30 transition-all group">
              <div className="h-12 w-12 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                <BarChart3 size={24} />
              </div>
              <h3 className="text-xl font-bold">Military-Grade Tracking</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">Browser-side fingerprinting and server-side verification ensure zero conversion loss.</p>
            </div>
            <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] space-y-4 hover:border-emerald-500/30 transition-all group">
              <div className="h-12 w-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold">Smart Fraud Guard</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">Instant pattern detection identifies bot traffic and cookie-stuffing before you pay for it.</p>
            </div>
            <div className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] space-y-4 hover:border-blue-500/30 transition-all group">
              <div className="h-12 w-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-bold">Dynamic Tiers</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">Incentivize top performers with automated commission tiering and performance bonuses.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Powerful Features — Deep Dive */}
      <section className="py-24 bg-zinc-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-indigo-600/10 blur-[150px] rounded-full" />
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="text-center space-y-4 mb-20">
            <p className="text-xs font-bold text-purple-400 uppercase tracking-[0.3em]">Deep Dive</p>
            <h2 className="text-4xl md:text-5xl font-bold">Powerful <span className="text-purple-500">Features</span></h2>
            <p className="text-zinc-400 max-w-lg mx-auto">Every tool you need to run, manage, and scale your affiliate program — all in one sleek dashboard.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: Globe, title: "Website-Level Tracking", desc: "No need to add products individually. Just paste your website URL and AffiTrack appends ?ref=ID to generate unique affiliate links instantly. Track visits, clicks, and conversions at the entire website level.", color: "text-blue-400", bg: "bg-blue-500/10", border: "hover:border-blue-500/30" },
              { icon: Users, title: "Marketer Unique ID System", desc: "Every marketer gets a permanent MKT_XXXXXX ID. Sellers simply enter this ID to link a marketer, and the system auto-generates tracking URLs. No complex codes or manual setup.", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "hover:border-emerald-500/30" },
              { icon: CreditCard, title: "Payment Request Workflow", desc: "Marketers can request withdrawals directly from the dashboard. Sellers receive notifications and process payments via UPI or bank transfer. Full audit trail for every transaction.", color: "text-amber-400", bg: "bg-amber-500/10", border: "hover:border-amber-500/30" },
              { icon: BarChart3, title: "Real-Time Analytics Dashboard", desc: "Live visitor counts, conversion rates, device distribution, and top-performing links — all updated in real-time. No delays, no estimates, just raw accurate data.", color: "text-purple-400", bg: "bg-purple-500/10", border: "hover:border-purple-500/30" },
              { icon: ShieldCheck, title: "Fraud Detection Engine", desc: "Our intelligent system flags suspicious patterns like rapid repeat visits, anomalous conversion rates, and bot signatures. Protect your budget from fake traffic automatically.", color: "text-rose-400", bg: "bg-rose-500/10", border: "hover:border-rose-500/30" },
              { icon: Target, title: "Flexible Commission Models", desc: "Set commissions as flat ₹ amounts or percentages per product/website. Customize rates for each product link and let the system calculate earnings automatically.", color: "text-indigo-400", bg: "bg-indigo-500/10", border: "hover:border-indigo-500/30" },
            ].map((f, i) => (
              <div key={i} className={`p-8 bg-zinc-900/30 border border-zinc-800 rounded-3xl space-y-4 ${f.border} transition-all group`}>
                <div className={`h-12 w-12 ${f.bg} rounded-2xl flex items-center justify-center ${f.color} group-hover:scale-110 transition-transform`}>
                  <f.icon size={24} />
                </div>
                <h3 className="text-xl font-bold">{f.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Benefits */}
      <section className="py-24 bg-zinc-900/10 border-y border-zinc-900 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[30%] h-[30%] bg-purple-600/10 blur-[120px] rounded-full" />
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="text-center space-y-4 mb-16">
            <p className="text-xs font-bold text-emerald-400 uppercase tracking-[0.3em]">Why Subscribe</p>
            <h2 className="text-4xl md:text-5xl font-bold">Subscription <span className="text-emerald-400">Benefits</span></h2>
            <p className="text-zinc-400">Unlock the full power of AffiTrack with a subscription tailored for Indian businesses.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { emoji: "🚀", title: "Unlimited Affiliate Links", desc: "Generate as many tracking links as you need. No caps, no limits — scale without restrictions." },
              { emoji: "🔒", title: "Advanced Fraud Protection", desc: "AI-powered fraud detection to protect your ad spend. Automatically flag and block suspicious conversions." },
              { emoji: "📊", title: "Priority Analytics", desc: "Get access to advanced analytics including device breakdown, geo distribution, and conversion funnels." },
              { emoji: "💰", title: "Automated Payouts", desc: "Streamline your marketer payments with built-in withdrawal requests, UPI support, and full payment history." },
              { emoji: "🇮🇳", title: "India-First Design", desc: "Pricing in INR, UPI payment support, Indian bank integration, and optimized for Indian internet speeds." },
              { emoji: "🎯", title: "Custom Commission Rules", desc: "Set per-product commission rates, define flat or percentage-based models, and create performance-based tiers." },
            ].map((b, i) => (
              <div key={i} className="p-6 bg-zinc-900/50 border border-zinc-800/50 rounded-2xl space-y-3 hover:border-emerald-500/20 hover:bg-emerald-500/5 transition-all">
                <span className="text-3xl">{b.emoji}</span>
                <h3 className="text-lg font-bold">{b.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built for India */}
      <section className="py-24 bg-zinc-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <p className="text-xs font-bold text-amber-400 uppercase tracking-[0.3em] mb-4">Made in India 🇮🇳</p>
                <h2 className="text-4xl md:text-5xl font-bold leading-tight">Built for <span className="text-amber-400">Bharat</span></h2>
                <p className="text-zinc-400 mt-4 leading-relaxed">AffiTrack is designed ground-up for the Indian digital ecosystem. From UPI payments to regional language support and INR-first pricing — we understand what Indian sellers and marketers need.</p>
              </div>
              <div className="space-y-4">
                {[
                  "UPI & Bank Transfer support for seamless payouts",
                  "Pricing designed for Indian startups (starts at ₹0)",
                  "Optimized for 3G/4G connections — lightweight & fast",
                  "GST-compliant invoicing for registered businesses",
                  "Support for regional languages (coming soon)",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-amber-400 shrink-0" />
                    <span className="text-sm text-zinc-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10 blur-3xl rounded-full" />
              <div className="relative bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl space-y-6">
                <div className="text-center space-y-2">
                  <p className="text-6xl">🇮🇳</p>
                  <h3 className="text-2xl font-bold">AffiTrack India</h3>
                  <p className="text-sm text-zinc-500">Powering affiliate growth for 2,000+ Indian brands</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800/50 text-center">
                    <p className="text-2xl font-bold text-amber-400">₹8.4L+</p>
                    <p className="text-[10px] text-zinc-500 uppercase font-bold">Revenue Tracked</p>
                  </div>
                  <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800/50 text-center">
                    <p className="text-2xl font-bold text-emerald-400">12.4k</p>
                    <p className="text-[10px] text-zinc-500 uppercase font-bold">Active Links</p>
                  </div>
                  <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800/50 text-center">
                    <p className="text-2xl font-bold text-indigo-400">24/7</p>
                    <p className="text-[10px] text-zinc-500 uppercase font-bold">Live Tracking</p>
                  </div>
                  <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800/50 text-center">
                    <p className="text-2xl font-bold text-purple-400">99.9%</p>
                    <p className="text-[10px] text-zinc-500 uppercase font-bold">Uptime SLA</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold font-display">Subscription Plans</h2>
            <p className="text-zinc-400">Flexible pricing designed to suit Indian startups and enterprises.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Basic */}
            <div className="p-8 bg-zinc-900/30 border border-zinc-800 rounded-3xl space-y-8 flex flex-col">
              <div>
                <h4 className="text-lg font-bold text-zinc-400">Starter</h4>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-5xl font-bold">₹0</span>
                  <span className="text-zinc-500">/mo</span>
                </div>
                <p className="mt-2 text-sm text-zinc-500">Perfect for exploring the platform</p>
              </div>
              <ul className="space-y-4 flex-1">
                <li className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={16} className="text-purple-400" /> Up to 500 visits/mo
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={16} className="text-purple-400" /> Basic Analytics
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={16} className="text-purple-400" /> Discord Support
                </li>
              </ul>
              <Link href="/register" className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-xl transition-all text-center">
                Get Started
              </Link>
            </div>

            {/* Pro */}
            <div className="p-8 bg-purple-500/5 border-2 border-purple-500/30 rounded-3xl space-y-8 relative flex flex-col ring-4 ring-purple-500/5 shadow-2xl shadow-purple-500/10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-purple-500 text-white text-[10px] font-bold rounded-full uppercase tracking-widest">Most Popular</div>
              <div>
                <h4 className="text-lg font-bold text-purple-400">Professional</h4>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-5xl font-bold">₹999</span>
                  <span className="text-zinc-500">/mo</span>
                </div>
                <p className="mt-2 text-sm text-zinc-500">For serious sellers and marketers</p>
              </div>
              <ul className="space-y-4 flex-1">
                <li className="flex items-center gap-3 text-sm text-zinc-100 font-medium">
                  <CheckCircle2 size={16} className="text-purple-400" /> Unlimited Tracking
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={16} className="text-purple-400" /> Fraud Guard System
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={16} className="text-purple-400" /> Advanced Admin Dash
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={16} className="text-purple-400" /> Priority Email Support
                </li>
              </ul>
              <Link href="/register" className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all text-center shadow-lg shadow-purple-500/20">
                Go Pro
              </Link>
            </div>

            {/* Enterprise */}
            <div className="p-8 bg-zinc-900/30 border border-zinc-800 rounded-3xl space-y-8 flex flex-col">
              <div>
                <h4 className="text-lg font-bold text-zinc-400">Enterprise</h4>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-5xl font-bold">₹4,999</span>
                  <span className="text-zinc-500">/mo</span>
                </div>
                <p className="mt-2 text-sm text-zinc-500">Full automation & scale</p>
              </div>
              <ul className="space-y-4 flex-1">
                <li className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={16} className="text-purple-400" /> API Access
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={16} className="text-purple-400" /> Multi-team Collab
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={16} className="text-purple-400" /> Dedicated Account Mgr
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-300">
                  <CheckCircle2 size={16} className="text-purple-400" /> custom Payout Rules
                </li>
              </ul>
              <Link href="/register" className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-xl transition-all text-center">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How fast is the click tracking?", a: "Our tracking engine processes clicks in under 5ms globally, ensuring no user slowdown." },
              { q: "Can I use my own domain?", a: "Yes, Professional and Enterprise plans support custom tracking domains for better branding." },
              { q: "Do you support UPI payouts?", a: "Absolutely. We are built for the Indian market and support all major UPI and Bank transfer methods." }
            ].map((item, i) => (
              <div key={i} className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl space-y-2">
                <h4 className="font-bold">{item.q}</h4>
                <p className="text-sm text-zinc-500">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 border-t border-zinc-900 bg-zinc-950 relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500/20 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Zap size={20} className="text-purple-500" />
              <span className="text-xl font-bold">AffiTrack</span>
            </div>
            <p className="text-sm text-zinc-500">Accelerating affiliate growth across the Indian digital landscape.</p>
          </div>
          <div>
            <h5 className="font-bold mb-4">Platform</h5>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>Tracking</li>
              <li>Automation</li>
              <li>Security</li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-4">Support</h5>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>Documentation</li>
              <li>API Reference</li>
              <li>Help Center</li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-4">Contact</h5>
            <p className="text-sm text-zinc-400">support@affitrack.in</p>
            <div className="flex gap-4 mt-4">
              <Globe size={18} className="text-zinc-500 hover:text-white transition-colors cursor-pointer" />
              <CreditCard size={18} className="text-zinc-500 hover:text-white transition-colors cursor-pointer" />
              <Users size={18} className="text-zinc-500 hover:text-white transition-colors cursor-pointer" />
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-zinc-900 flex justify-between items-center text-xs text-zinc-600">
          <p>© 2026 AffiTrack India. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
