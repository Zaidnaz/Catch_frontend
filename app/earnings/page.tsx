"use client";

import Link from 'next/link';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { AppWalletProvider } from '@/components/AppWalletProvider';
import { GlobalProvider } from '@/context/store';
import { ThemeProvider } from '@/context/ThemeContext';
import { ArrowLeft, TrendingUp, Send, Download, ArrowUpRight, ArrowDownLeft, Filter } from 'lucide-react';
import { useState } from 'react';

const EarningsContent = () => {
  const [filter, setFilter] = useState('all');

  // Mock data
  const transactions = [
    {
      id: 1,
      type: 'received',
      title: 'Bounty Payment',
      description: 'Data Collection Task',
      amount: '2.5 SOL',
      date: '2024-01-02',
      hash: 'xKm9...'
    },
    {
      id: 2,
      type: 'sent',
      title: 'Bounty Posted',
      description: 'Content Review',
      amount: '1.8 SOL',
      date: '2024-01-01',
      hash: 'aBc7...'
    },
    {
      id: 3,
      type: 'received',
      title: 'Bounty Payment',
      description: 'Translation Task',
      amount: '3.0 SOL',
      date: '2023-12-28',
      hash: 'xZq3...'
    },
    {
      id: 4,
      type: 'sent',
      title: 'Bounty Posted',
      description: 'Design Review',
      amount: '5.0 SOL',
      date: '2023-12-25',
      hash: 'mNp1...'
    }
  ];

  const filteredTransactions = filter === 'all'
    ? transactions
    : transactions.filter(t => t.type === filter);

  const totalReceived = transactions
    .filter(t => t.type === 'received')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  const totalSent = transactions
    .filter(t => t.type === 'sent')
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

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
                <TrendingUp className="w-4 h-4 text-emerald-500" />
              </div>
              <span className="text-sm text-emerald-400">Financial</span>
            </div>
            <h1 className="text-4xl font-bold mb-2">Earnings & History</h1>
            <p className="text-zinc-400">Track all your payments and bounties</p>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-6 rounded-lg bg-zinc-900/50 border border-zinc-800">
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs text-zinc-500">Received</div>
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <ArrowDownLeft className="w-4 h-4 text-emerald-500" />
                </div>
              </div>
              <div className="text-3xl font-bold">{totalReceived.toFixed(1)}</div>
              <div className="text-xs text-zinc-400 mt-2">Total SOL received</div>
            </div>

            <div className="p-6 rounded-lg bg-zinc-900/50 border border-zinc-800">
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs text-zinc-500">Sent</div>
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                </div>
              </div>
              <div className="text-3xl font-bold">{totalSent.toFixed(1)}</div>
              <div className="text-xs text-zinc-400 mt-2">Total SOL sent</div>
            </div>

            <div className="p-6 rounded-lg bg-zinc-900/50 border border-zinc-800">
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs text-zinc-500">Net Balance</div>
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                </div>
              </div>
              <div className="text-3xl font-bold text-emerald-400">{(totalReceived - totalSent).toFixed(1)}</div>
              <div className="text-xs text-zinc-400 mt-2">SOL in your pocket</div>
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
              onClick={() => setFilter('received')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'received'
                  ? 'bg-emerald-500 text-black'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:border-emerald-500/30'
              }`}
            >
              Received
            </button>
            <button
              onClick={() => setFilter('sent')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'sent'
                  ? 'bg-emerald-500 text-black'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:border-emerald-500/30'
              }`}
            >
              Sent
            </button>
          </div>

          {/* Transaction List */}
          <div className="space-y-2">
            {filteredTransactions.map((tx) => (
              <div key={tx.id} className="flex items-center gap-4 p-4 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-emerald-500/30 transition-colors">
                <div className={`flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0 ${
                  tx.type === 'received'
                    ? 'bg-emerald-500/10 border border-emerald-500/20'
                    : 'bg-zinc-700/10 border border-zinc-700/20'
                }`}>
                  {tx.type === 'received' ? (
                    <ArrowDownLeft className="w-5 h-5 text-emerald-500" />
                  ) : (
                    <ArrowUpRight className="w-5 h-5 text-zinc-400" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-semibold mb-1">{tx.title}</div>
                  <div className="text-xs text-zinc-500">{tx.description}</div>
                  <div className="text-xs text-zinc-600 mt-1">{tx.hash}</div>
                </div>
                <div className="text-right">
                  <div className={`font-semibold mb-1 ${tx.type === 'received' ? 'text-emerald-400' : 'text-zinc-400'}`}>
                    {tx.type === 'received' ? '+' : '-'}{tx.amount}
                  </div>
                  <div className="text-xs text-zinc-500">{tx.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default function EarningsPage() {
  return (
    <AppWalletProvider>
      <ThemeProvider>
        <GlobalProvider>
          <EarningsContent />
        </GlobalProvider>
      </ThemeProvider>
    </AppWalletProvider>
  );
}
