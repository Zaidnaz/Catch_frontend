"use client";

import Link from 'next/link';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { AppWalletProvider } from '@/components/AppWalletProvider';
import { GlobalProvider } from '@/context/store';
import { ThemeProvider } from '@/context/ThemeContext';
import { ArrowLeft, CheckCircle, XCircle, Clock, DollarSign, Calendar, User } from 'lucide-react';
import { useState } from 'react';

interface HistoryItem {
  id: string;
  bountyTitle: string;
  workerName: string;
  reward: number;
  status: 'completed' | 'rejected';
  completedAt: string;
  transactionHash: string;
  submissionUrl: string;
  validationType: 'manual' | 'ai';
}

const HistoryContent = () => {
  const [filter, setFilter] = useState<'all' | 'completed' | 'rejected'>('all');
  
  // Mock history data
  const historyItems: HistoryItem[] = [
    {
      id: '1',
      bountyTitle: 'Label 100 images',
      workerName: 'alex_worker',
      reward: 5.0,
      status: 'completed',
      completedAt: '2 days ago',
      transactionHash: 'ABC123...XYZ789',
      submissionUrl: 'ipfs://QmExample1',
      validationType: 'ai',
    },
    {
      id: '2',
      bountyTitle: 'Build API wrapper',
      workerName: 'crypto_dev',
      reward: 12.5,
      status: 'completed',
      completedAt: '5 days ago',
      transactionHash: 'DEF456...UVW012',
      submissionUrl: 'ipfs://QmExample2',
      validationType: 'manual',
    },
    {
      id: '3',
      bountyTitle: 'Write technical documentation',
      workerName: 'tech_writer',
      reward: 8.0,
      status: 'completed',
      completedAt: '1 week ago',
      transactionHash: 'GHI789...RST345',
      submissionUrl: 'ipfs://QmExample3',
      validationType: 'ai',
    },
    {
      id: '4',
      bountyTitle: 'Design logo variants',
      workerName: 'designer_pro',
      reward: 10.0,
      status: 'rejected',
      completedAt: '1 week ago',
      transactionHash: '',
      submissionUrl: 'ipfs://QmExample4',
      validationType: 'manual',
    },
    {
      id: '5',
      bountyTitle: 'Data entry for 500 records',
      workerName: 'data_specialist',
      reward: 6.5,
      status: 'completed',
      completedAt: '2 weeks ago',
      transactionHash: 'JKL012...MNO678',
      submissionUrl: 'ipfs://QmExample5',
      validationType: 'ai',
    },
  ];

  const filteredItems = historyItems.filter(item => 
    filter === 'all' || item.status === filter
  );

  const completedCount = historyItems.filter(item => item.status === 'completed').length;
  const rejectedCount = historyItems.filter(item => item.status === 'rejected').length;
  const totalSpent = historyItems.filter(item => item.status === 'completed').reduce((sum, item) => sum + item.reward, 0);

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
            <Link href="/creator" className="flex items-center space-x-2 text-emerald-500 hover:text-emerald-400 transition-colors text-sm">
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
                <Calendar className="w-4 h-4 text-emerald-500" />
              </div>
              <div>
                <h1 className="text-4xl font-bold">Completion History</h1>
                <p className="text-zinc-400 mt-1">Track all completed and rejected bounties</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="rounded-lg bg-zinc-900/50 border border-zinc-800 p-4">
                <div className="text-sm text-zinc-400 mb-1">Total Completed</div>
                <div className="text-2xl font-bold text-emerald-500">{completedCount}</div>
              </div>
              <div className="rounded-lg bg-zinc-900/50 border border-zinc-800 p-4">
                <div className="text-sm text-zinc-400 mb-1">Rejected</div>
                <div className="text-2xl font-bold text-red-500">{rejectedCount}</div>
              </div>
              <div className="rounded-lg bg-zinc-900/50 border border-zinc-800 p-4">
                <div className="text-sm text-zinc-400 mb-1">Total Paid Out</div>
                <div className="text-2xl font-bold text-emerald-500">{totalSpent.toFixed(1)} SOL</div>
              </div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                filter === 'all'
                  ? 'bg-emerald-500 text-black'
                  : 'bg-zinc-900/50 border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              All ({historyItems.length})
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                filter === 'completed'
                  ? 'bg-emerald-500 text-black'
                  : 'bg-zinc-900/50 border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              Completed ({completedCount})
            </button>
            <button
              onClick={() => setFilter('rejected')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                filter === 'rejected'
                  ? 'bg-emerald-500 text-black'
                  : 'bg-zinc-900/50 border border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              Rejected ({rejectedCount})
            </button>
          </div>

          {/* History List */}
          <div className="space-y-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className={`rounded-lg border p-6 transition-all ${
                  item.status === 'completed'
                    ? 'bg-zinc-900/50 border-zinc-800'
                    : 'bg-red-500/5 border-red-500/30'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-lg font-bold">{item.bountyTitle}</h3>
                      {item.status === 'completed' ? (
                        <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-medium">
                          <CheckCircle className="w-3 h-3" />
                          Completed
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-medium">
                          <XCircle className="w-3 h-3" />
                          Rejected
                        </div>
                      )}
                      <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-xs font-medium">
                        {item.validationType === 'ai' ? '🤖 AI' : '🤝 Manual'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-zinc-400">
                        <User className="w-4 h-4" />
                        <span>Worker: <span className="text-zinc-300">{item.workerName}</span></span>
                      </div>
                      <div className="flex items-center gap-2 text-zinc-400">
                        <Clock className="w-4 h-4" />
                        <span>Completed: <span className="text-zinc-300">{item.completedAt}</span></span>
                      </div>
                      <div className="flex items-center gap-2 text-zinc-400">
                        <DollarSign className="w-4 h-4" />
                        <span>Reward: <span className="text-emerald-500 font-bold">{item.reward} SOL</span></span>
                      </div>
                      {item.status === 'completed' && (
                        <div className="flex items-center gap-2 text-zinc-400">
                          <span>Tx: <span className="text-zinc-300 font-mono text-xs">{item.transactionHash}</span></span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 p-3 bg-black/30 rounded-lg border border-zinc-800">
                      <p className="text-xs text-zinc-500 mb-1">Submission URL:</p>
                      <p className="text-sm text-zinc-300 font-mono break-all">{item.submissionUrl}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="rounded-lg bg-zinc-900/50 border border-zinc-800 p-8 text-center">
              <Calendar className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
              <p className="text-zinc-400">No items in this category</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default function HistoryPage() {
  return (
    <AppWalletProvider>
      <ThemeProvider>
        <GlobalProvider>
          <HistoryContent />
        </GlobalProvider>
      </ThemeProvider>
    </AppWalletProvider>
  );
}
