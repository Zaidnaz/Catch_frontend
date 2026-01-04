"use client";

import Link from 'next/link';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { AppWalletProvider } from '@/components/AppWalletProvider';
import { GlobalProvider } from '@/context/store';
import { ThemeProvider } from '@/context/ThemeContext';
import { BountyCreation } from '@/components/BountyCreation';
import { BountyList } from '@/components/BountyList';
import { ArrowLeft, Pen, Plus, Activity, TrendingUp, CheckSquare, Clock } from 'lucide-react';

const CreatorContent = () => {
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
                <Pen className="w-4 h-4 text-emerald-500" />
              </div>
              <span className="text-sm text-emerald-400">Creator Mode</span>
            </div>
            <h1 className="text-4xl font-bold mb-2">Post & Manage Bounties</h1>
            <p className="text-zinc-400">Create tasks, find workers, and manage quality</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Active Bounties</div>
              <div className="text-2xl font-bold">0</div>
            </div>
            <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">In Progress</div>
              <div className="text-2xl font-bold">0</div>
            </div>
            <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Total Spent</div>
              <div className="text-2xl font-bold">0 SOL</div>
            </div>
            <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-1">Completion Rate</div>
              <div className="text-2xl font-bold">--</div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-4">
            <Link href="/creator/validation" className="flex gap-4 p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-emerald-500/30 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-500/20 transition-colors">
                <Clock className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                <h3 className="font-bold mb-1">Validate Submissions</h3>
                <p className="text-sm text-zinc-400">Review & approve worker submissions</p>
                <p className="text-xs text-emerald-500 mt-2">2 pending →</p>
              </div>
            </Link>

            <Link href="/creator/history" className="flex gap-4 p-6 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-emerald-500/30 transition-colors group">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-500/20 transition-colors">
                <CheckSquare className="w-6 h-6 text-emerald-500" />
              </div>
              <div>
                <h3 className="font-bold mb-1">Completion History</h3>
                <p className="text-sm text-zinc-400">View completed bounties & payouts</p>
              </div>
            </Link>
          </div>

          {/* Create Bounty Section */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Plus className="w-5 h-5 text-emerald-500" />
              <h2 className="text-2xl font-bold">Create New Bounty</h2>
            </div>
            <BountyCreation />
          </div>

          {/* Your Bounties */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Activity className="w-5 h-5 text-emerald-500" />
              <h2 className="text-2xl font-bold">Your Bounties</h2>
            </div>
            <BountyList />
          </div>
        </div>
      </main>
    </div>
  );
};

export default function CreatorPage() {
  return (
    <AppWalletProvider>
      <ThemeProvider>
        <GlobalProvider>
          <CreatorContent />
        </GlobalProvider>
      </ThemeProvider>
    </AppWalletProvider>
  );
}
