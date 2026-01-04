'use client';

import React, { useState } from 'react';
import { PublicKey } from '@solana/web3.js';
import { useSourceGrid } from '../hooks/useSourceGrid';

interface BountyData {
  publicKey: PublicKey;
  requester: PublicKey;
  description: string;
  reward: number;
  state: 'Open' | 'Submitted' | 'Completed' | 'Approved' | 'Rejected';
  dataUrl: string;
}

interface BountyManagerProps {
  bounty: BountyData;
  onUpdate?: () => void;
}

const BountyManager: React.FC<BountyManagerProps> = ({ bounty, onUpdate }) => {
  const { deleteBounty, closeBounty, withdrawBounty, isSubmitting, wallet } = useSourceGrid();
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const isOwner = wallet.publicKey?.equals(bounty.requester);
  const isCompleted = ['Approved', 'Rejected', 'Completed'].includes(bounty.state);

  const handleDelete = async () => {
    if (!isOwner) {
      setError('Only bounty creator can delete.');
      return;
    }

    if (!window.confirm('Delete this bounty permanently? This cannot be undone.')) return;

    try {
      setStatus('Deleting bounty...');
      await deleteBounty(bounty.publicKey);
      setSuccess('Bounty deleted successfully!');
      onUpdate?.();
    } catch (err: any) {
      setError(err?.message || 'Failed to delete bounty');
    } finally {
      setStatus('');
    }
  };

  const handleClose = async () => {
    if (!isOwner) {
      setError('Only bounty creator can close.');
      return;
    }

    if (!window.confirm('Are you sure you want to close this bounty?')) return;

    try {
      setStatus('Closing bounty...');
      await closeBounty(bounty.publicKey);
      setSuccess('Bounty closed successfully!');
      onUpdate?.();
    } catch (err: any) {
      setError(err?.message || 'Failed to close bounty');
    } finally {
      setStatus('');
    }
  };

  const handleWithdraw = async () => {
    if (!isOwner) {
      setError('Only bounty creator can withdraw.');
      return;
    }

    if (bounty.state !== 'Open' && bounty.state !== 'Submitted') {
      setError('Can only withdraw from open or submitted bounties.');
      return;
    }

    if (!window.confirm('Are you sure you want to withdraw this bounty?')) return;

    try {
      setStatus('Withdrawing bounty...');
      await withdrawBounty(bounty.publicKey);
      setSuccess('Bounty withdrawn successfully!');
      onUpdate?.();
    } catch (err: any) {
      setError(err?.message || 'Failed to withdraw bounty');
    } finally {
      setStatus('');
    }
  };

  const getStatusColor = (state: string) => {
    switch (state) {
      case 'Open':
        return 'text-blue-400 bg-blue-900/30';
      case 'Submitted':
        return 'text-yellow-400 bg-yellow-900/30';
      case 'Completed':
        return 'text-emerald-400 bg-emerald-900/30';
      case 'Approved':
        return 'text-green-400 bg-green-900/30';
      case 'Rejected':
        return 'text-red-400 bg-red-900/30';
      default:
        return 'text-zinc-400 bg-zinc-900/30';
    }
  };

  return (
    <div className="space-y-4 rounded-lg border border-zinc-800 bg-zinc-900/60 p-6 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">Bounty</h3>
          <p className="text-xs text-zinc-400">ID: {bounty.publicKey.toString().slice(0, 8)}...</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(bounty.state)}`}>
          {bounty.state}
        </span>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-zinc-400">Reward</label>
            <p className="text-sm font-semibold text-white">{bounty.reward} SOL</p>
          </div>
          <div>
            <label className="text-xs text-zinc-400">Status</label>
            <p className="text-sm font-semibold text-white capitalize">{bounty.state}</p>
          </div>
        </div>
        <div>
          <label className="text-xs text-zinc-400">Description</label>
          <p className="text-sm text-zinc-200 line-clamp-3">{bounty.description}</p>
        </div>

        {/* Status Messages */}
        {status && <p className="text-xs text-blue-400">{status}</p>}
        {error && <p className="text-xs text-red-400">{error}</p>}
        {success && <p className="text-xs text-emerald-400">{success}</p>}

        {/* Action Buttons */}
        {isOwner && !isCompleted && (
          <div className="flex gap-2 pt-2">
            <button
              onClick={handleDelete}
              className="flex-1 rounded-md bg-red-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-500 disabled:opacity-60"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Deleting...' : 'Delete'}
            </button>
            <button
              onClick={handleWithdraw}
              className="flex-1 rounded-md bg-amber-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-amber-500 disabled:opacity-60"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Withdrawing...' : 'Withdraw'}
            </button>
            <button
              onClick={handleClose}
              className="flex-1 rounded-md bg-zinc-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-zinc-600 disabled:opacity-60"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Closing...' : 'Close'}
            </button>
          </div>
        )}

        {isCompleted && (
          <div className="rounded-md bg-emerald-900/30 p-3 text-center">
            <p className="text-xs font-semibold text-emerald-300">✓ Bounty Completed</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BountyManager;
