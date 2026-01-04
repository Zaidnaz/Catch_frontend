'use client';

import React, { useState } from 'react';
import { PublicKey } from '@solana/web3.js';
import BountyManager from './BountyManager';

interface BountyData {
  publicKey: PublicKey;
  requester: PublicKey;
  description: string;
  reward: number;
  state: 'Open' | 'Submitted' | 'Completed' | 'Approved' | 'Rejected';
  dataUrl: string;
}

interface BountyListProps {
  bounties: BountyData[];
  isLoading?: boolean;
  onBountyUpdate?: () => void;
}

const BountyListWithFilters: React.FC<BountyListProps> = ({ bounties, isLoading = false, onBountyUpdate }) => {
  const [filterState, setFilterState] = useState<'all' | 'open' | 'submitted' | 'completed'>('all');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const filteredBounties = bounties.filter((bounty) => {
    if (filterState === 'all') return true;
    if (filterState === 'open') return bounty.state === 'Open';
    if (filterState === 'submitted') return bounty.state === 'Submitted';
    if (filterState === 'completed') return ['Completed', 'Approved', 'Rejected'].includes(bounty.state);
    return true;
  });

  const stats = {
    total: bounties.length,
    open: bounties.filter((b) => b.state === 'Open').length,
    submitted: bounties.filter((b) => b.state === 'Submitted').length,
    completed: bounties.filter((b) => ['Completed', 'Approved', 'Rejected'].includes(b.state)).length,
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
          <p className="text-xs text-zinc-400">Total</p>
          <p className="text-2xl font-bold text-white">{stats.total}</p>
        </div>
        <div className="rounded-lg border border-blue-800 bg-blue-900/20 p-4">
          <p className="text-xs text-blue-300">Open</p>
          <p className="text-2xl font-bold text-blue-400">{stats.open}</p>
        </div>
        <div className="rounded-lg border border-yellow-800 bg-yellow-900/20 p-4">
          <p className="text-xs text-yellow-300">Submitted</p>
          <p className="text-2xl font-bold text-yellow-400">{stats.submitted}</p>
        </div>
        <div className="rounded-lg border border-emerald-800 bg-emerald-900/20 p-4">
          <p className="text-xs text-emerald-300">Completed</p>
          <p className="text-2xl font-bold text-emerald-400">{stats.completed}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          {(['all', 'open', 'submitted', 'completed'] as const).map((state) => (
            <button
              key={state}
              onClick={() => setFilterState(state)}
              className={`rounded-md px-4 py-2 text-xs font-semibold transition ${
                filterState === state
                  ? 'bg-emerald-500 text-zinc-950'
                  : 'border border-zinc-700 text-zinc-300 hover:border-zinc-600'
              }`}
            >
              {state.charAt(0).toUpperCase() + state.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setView('grid')}
            className={`rounded-md px-3 py-2 text-xs font-semibold ${
              view === 'grid' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Grid
          </button>
          <button
            onClick={() => setView('list')}
            className={`rounded-md px-3 py-2 text-xs font-semibold ${
              view === 'list' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white'
            }`}
          >
            List
          </button>
        </div>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="text-center py-12">
          <p className="text-zinc-400">Loading bounties...</p>
        </div>
      ) : filteredBounties.length === 0 ? (
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-12 text-center">
          <p className="text-zinc-400">No bounties found.</p>
        </div>
      ) : (
        <div
          className={
            view === 'grid'
              ? 'grid gap-6 md:grid-cols-2'
              : 'space-y-4'
          }
        >
          {filteredBounties.map((bounty) => (
            <div key={bounty.publicKey.toString()} className={view === 'list' ? '' : ''}>
              <BountyManager bounty={bounty} onUpdate={onBountyUpdate} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BountyListWithFilters;
