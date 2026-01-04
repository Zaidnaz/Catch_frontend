"use client";

import Link from 'next/link';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { AppWalletProvider } from '@/components/AppWalletProvider';
import { GlobalProvider } from '@/context/store';
import { ThemeProvider } from '@/context/ThemeContext';
import { BountyList } from '@/components/BountyList';
import { ArrowLeft, Briefcase, Clock, CheckCircle2, DollarSign } from 'lucide-react';

const WorkerContent = () => {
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
            <Link href="/dashboard" className="flex items-center space-x-2 text-emerald-500 hover:text-emerald-400 transition-colors text-sm">
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </Link>
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center font-bold text-black text-sm">
                C
              </div>
              <span className="text-lg font-semibold">CATCH</span>
            </Link>
            <WalletMultiButton className="!bg-emerald-500 !hover:bg-emerald-400 !text-black !font-medium !rounded-lg !text-sm" />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        <div className="space-y-8">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-emerald-500" />
              </div>
              <span className="text-sm text-emerald-400">Worker Mode</span>
            </div>
            <h1 className="text-4xl font-bold mb-2">Available Tasks</h1>
            <p className="text-zinc-400">Browse and complete bounties to earn SOL</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Active Tasks</div>
              <div className="text-2xl font-bold">0</div>
            </div>
            <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Completed</div>
              <div className="text-2xl font-bold">0</div>
            </div>
            <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Earnings</div>
              <div className="text-2xl font-bold">0 SOL</div>
            </div>
            <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Success Rate</div>
              <div className="text-2xl font-bold">--</div>
            </div>
          </div>

          {/* Trial Task CTA */}
          <div className="relative rounded-xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent p-8 overflow-hidden group hover:border-emerald-500/50 transition-all">
            {/* Glow effect */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none group-hover:bg-emerald-500/30 transition-all"></div>
            <div className="relative flex items-start justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-xs font-semibold text-emerald-400 mb-3">
                  🚀 Featured Task
                </div>
                <h2 className="text-2xl font-bold mb-2">Try a Task Now</h2>
                <p className="text-zinc-400 mb-4">Complete this trial task to earn SOL and help improve Solana data quality</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span className="text-zinc-300">Label 100 images for AI training</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-emerald-500" />
                    <span className="text-zinc-300">Earn <span className="font-bold text-emerald-500">5.0 SOL</span></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-500" />
                    <span className="text-zinc-300">~2 hours • AI validation</span>
                  </div>
                </div>
              </div>
              <Link href="/worker/task" className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-lg transition-all whitespace-nowrap shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:scale-105">
                Start Task
              </Link>
            </div>
          </div>

          {/* Ecosystem Impact */}
          <div className="p-6 rounded-xl bg-zinc-900/50 border border-zinc-800">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-xl">⚡</span>
              </div>
              <div>
                <h3 className="font-bold text-emerald-400 mb-2">Your Work Strengthens Solana</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Every task you complete helps validate token metadata, improve staking data quality, and create AI training datasets. 
                  This builds trust, reduces scams, and helps validators make better decisions.
                </p>
              </div>
            </div>
          </div>

          {/* Bounty List */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Open Bounties</h2>
            <BountyList />
          </div>
        </div>
      </main>
    </div>
  );
};

export default function WorkerPage() {
  return (
    <AppWalletProvider>
      <ThemeProvider>
        <GlobalProvider>
          <WorkerContent />
        </GlobalProvider>
      </ThemeProvider>
    </AppWalletProvider>
  );
}
