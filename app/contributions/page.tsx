"use client";

import Link from 'next/link';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { AppWalletProvider } from '@/components/AppWalletProvider';
import { GlobalProvider } from '@/context/store';
import { ThemeProvider } from '@/context/ThemeContext';
import { ArrowLeft, BarChart3, CheckCircle2, Clock, Filter } from 'lucide-react';
import { useState } from 'react';

const ContributionsContent = () => {
  const [filter, setFilter] = useState('all');

  // Mock data
  const contributions = [
    {
      id: 1,
      title: 'Data Collection Task',
      status: 'completed',
      reward: '2.5 SOL',
      date: '2 days ago',
      earnings: '2.5 SOL'
    },
    {
      id: 2,
      title: 'Content Review',
      status: 'in-progress',
      reward: '1.8 SOL',
      date: 'Today',
      earnings: '--'
    },
    {
      id: 3,
      title: 'Translation Task',
      status: 'completed',
      reward: '3.0 SOL',
      date: '5 days ago',
      earnings: '3.0 SOL'
    }
  ];

  const filteredContributions = filter === 'all' 
    ? contributions 
    : contributions.filter(c => c.status === filter);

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
                <BarChart3 className="w-4 h-4 text-emerald-500" />
              </div>
              <span className="text-sm text-emerald-400">Track & Analyze</span>
            </div>
            <h1 className="text-4xl font-bold mb-2">Your Contributions</h1>
            <p className="text-zinc-400">View all your completed and in-progress work</p>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-2">Total Completed</div>
              <div className="text-3xl font-bold">24</div>
            </div>
            <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-2">In Progress</div>
              <div className="text-3xl font-bold">3</div>
            </div>
            <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-2">Total Earned</div>
              <div className="text-3xl font-bold">58.5</div>
              <div className="text-xs text-zinc-400 mt-1">SOL</div>
            </div>
            <div className="p-4 rounded-lg bg-zinc-900/50 border border-zinc-800">
              <div className="text-xs text-zinc-500 mb-2">Avg. Per Task</div>
              <div className="text-3xl font-bold">2.4</div>
              <div className="text-xs text-zinc-400 mt-1">SOL</div>
            </div>
          </div>

          {/* Filter */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-emerald-500 text-black'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:border-emerald-500/30'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'completed'
                  ? 'bg-emerald-500 text-black'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:border-emerald-500/30'
              }`}
            >
              Completed
            </button>
            <button
              onClick={() => setFilter('in-progress')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'in-progress'
                  ? 'bg-emerald-500 text-black'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:border-emerald-500/30'
              }`}
            >
              In Progress
            </button>
          </div>

          {/* Contributions List */}
          <div className="space-y-2">
            {filteredContributions.map((contribution) => (
              <div key={contribution.id} className="flex items-center gap-4 p-4 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-emerald-500/30 transition-colors">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex-shrink-0">
                  {contribution.status === 'completed' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  ) : (
                    <Clock className="w-5 h-5 text-yellow-500" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-semibold mb-1">{contribution.title}</div>
                  <div className="text-xs text-zinc-500">{contribution.date}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold mb-1">{contribution.reward}</div>
                  <div className="text-xs text-emerald-400">{contribution.earnings}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default function ContributionsPage() {
  return (
    <AppWalletProvider>
      <ThemeProvider>
        <GlobalProvider>
          <ContributionsContent />
        </GlobalProvider>
      </ThemeProvider>
    </AppWalletProvider>
  );
}
