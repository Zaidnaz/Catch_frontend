"use client";

import Link from 'next/link';
import { 
  ArrowRight, 
  Zap, 
  Shield, 
  BrainCircuit, 
  Users
} from 'lucide-react';
import DataCurrencyHero from '@/components/DataCurrencyHero';
import FeatureCardsWithThreads from '@/components/FeatureCardsWithThreads';
import LetterGlitch from '@/components/LetterGlitch';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Grid Background */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(16 185 129 / 0.15) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Navigation */}
      <nav className="relative z-20 border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-black text-sm">
                C
              </div>
              <span className="text-lg font-semibold">CATCH</span>
            </Link>
            <div className="flex gap-3">
              <Link 
                href="/login"
                className="px-4 py-1.5 text-sm rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-medium transition-colors shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40"
              >
                Launch App
              </Link>
              <Link 
                href="/dashboard"
                className="px-4 py-1.5 text-sm rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-medium transition-colors"
              >
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 px-6 pt-24 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-sm">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-emerald-400">AI-Powered Marketplace</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Decentralized tasks,
              <br />
              <span className="text-emerald-500">instant validation</span>
            </h1>
            
            <p className="text-lg text-zinc-400 max-w-2xl">
              Post bounties, complete tasks, get paid in SOL. Smart contracts handle escrow, AI validates submissions instantly.
            </p>

            <div className="flex gap-3 pt-4">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-all shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:scale-105"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#features"
                className="px-6 py-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-semibold text-sm transition-all hover:border-emerald-500/30"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-16 grid grid-cols-3 gap-8 py-8 border-y border-zinc-800">
            <div>
              <div className="text-2xl font-bold text-emerald-500">$2.5M+</div>
              <div className="text-sm text-zinc-500 mt-1">Total Volume</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-500">12K+</div>
              <div className="text-sm text-zinc-500 mt-1">Tasks Done</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-500">99%</div>
              <div className="text-sm text-zinc-500 mt-1">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* DATA IS NEW CURRENCY - 3D Cube Grid */}
      <section className="relative z-10 px-6 py-12 bg-gradient-to-b from-zinc-900/40 via-black to-zinc-900/20">
        <div className="max-w-6xl mx-auto">
          <DataCurrencyHero 
            maxAngle={30}
            radius={5}
            fontSize={60}
            autoAnimate={true}
            rippleOnClick={true}
            textColor="#10b981"
            faceColor="#0f172a"
            borderStyle="1px solid rgba(16, 185, 129, 0.3)"
            shadow="0 0 20px rgba(16, 185, 129, 0.2)"
          />
          <p className="text-center mt-12 text-zinc-400 max-w-2xl mx-auto text-lg">
            Every verified task strengthens Solana. Our network validates metadata, improves staking data, and reduces fraud across the ecosystem.
          </p>
        </div>
      </section>

      {/* Features Section with Thread Connections */}
      <section id="features" className="relative z-10 px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Strengthening Solana's Ecosystem</h2>
            <p className="text-zinc-400">Crowdsourced data validation that improves network health</p>
          </div>
          
          <FeatureCardsWithThreads />

          {/* Solana Benefits Callout */}
          <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent border border-emerald-500/30">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-lg bg-emerald-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-emerald-500/30">
                <span className="text-xl">⚡</span>
              </div>
              <div>
                <h4 className="font-bold text-emerald-400 mb-2">Building Stronger Infrastructure</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Tasks verify token metadata, validate staking info, and label transaction patterns. 
                  This creates training data for next-gen wallets and helps validators make safer delegation decisions, 
                  improving network decentralization.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">How It Works</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* For Workers */}
            <div className="p-8 rounded-xl bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 border border-zinc-800">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-400 font-medium mb-6">
                <span>👷</span> For Workers
              </div>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-black text-sm font-bold flex-shrink-0 shadow-lg shadow-emerald-500/30">
                    1
                  </div>
                  <div>
                    <div className="font-bold mb-1">Browse Tasks</div>
                    <div className="text-sm text-zinc-400">Find data validation bounties</div>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-black text-sm font-bold flex-shrink-0 shadow-lg shadow-emerald-500/30">
                    2
                  </div>
                  <div>
                    <div className="font-bold mb-1">Submit Work</div>
                    <div className="text-sm text-zinc-400">Complete task, upload results</div>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-black text-sm font-bold flex-shrink-0 shadow-lg shadow-emerald-500/30">
                    3
                  </div>
                  <div>
                    <div className="font-bold mb-1">Get Paid Instantly</div>
                    <div className="text-sm text-zinc-400">AI validates, SOL sent automatically</div>
                  </div>
                </div>
              </div>
            </div>

            {/* For Creators */}
            <div className="p-8 rounded-xl bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 border border-zinc-800">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-400 font-medium mb-6">
                <span>🎯</span> For Creators
              </div>
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-black text-sm font-bold flex-shrink-0 shadow-lg shadow-emerald-500/30">
                    1
                  </div>
                  <div>
                    <div className="font-bold mb-1">Post Bounty</div>
                    <div className="text-sm text-zinc-400">Define task, set SOL reward</div>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-black text-sm font-bold flex-shrink-0 shadow-lg shadow-emerald-500/30">
                    2
                  </div>
                  <div>
                    <div className="font-bold mb-1">Choose Validation</div>
                    <div className="text-sm text-zinc-400">Manual review or AI automation</div>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-black text-sm font-bold flex-shrink-0 shadow-lg shadow-emerald-500/30">
                    3
                  </div>
                  <div>
                    <div className="font-bold mb-1">Get Quality Data</div>
                    <div className="text-sm text-zinc-400">Validated results on-chain</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Glitch Matrix Section */}
      <section className="relative z-10 px-6 py-16 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">The Future Is Here</h2>
            <p className="text-zinc-400">Powered by cutting-edge AI and blockchain validation</p>
          </div>
          <div className="rounded-xl border border-emerald-500/20 overflow-hidden bg-black/50 backdrop-blur-sm h-48 sm:h-64">
            <LetterGlitch 
              glitchColors={['#0f172a', '#10b981', '#06b6d4', '#8b5cf6']}
              glitchSpeed={75}
              outerVignette={true}
              centerVignette={false}
              smooth={true}
              characters='CATCH123456789DATA!@#$%'
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent p-12 text-center overflow-hidden">
            {/* Glow effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
            <div className="relative">
              <h2 className="text-4xl font-bold mb-4">Ready to get started?</h2>
              <p className="text-zinc-400 mb-8 max-w-lg mx-auto">
                Join the decentralized task marketplace improving Solana's data quality
              </p>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-base transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-105"
              >
                Launch App
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-zinc-800 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-black text-sm">
                C
              </div>
              <span className="text-lg font-semibold">CATCH</span>
            </div>
            <div className="text-sm text-zinc-500">
              Built on Solana • Powered by AI
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
