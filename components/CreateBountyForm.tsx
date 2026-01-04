'use client';

import React, { useState, useMemo } from 'react';
import { uploadToPinata } from '../utils/uploadToPinata';
import { useSourceGrid } from '../hooks/useSourceGrid';

const DAILY_BOUNTY_LIMIT = 5;

const CreateBountyForm: React.FC = () => {
  const { createBounty, isSubmitting, wallet, checkDailyLimit, incrementDailyCount, getDailySubmissionCount } = useSourceGrid();
  const [description, setDescription] = useState('');
  const [reward, setReward] = useState<number>(0.1);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');

  const dailyCount = useMemo(() => getDailySubmissionCount(), [getDailySubmissionCount]);
  const remainingBounties = DAILY_BOUNTY_LIMIT - dailyCount;
  const canSubmit = remainingBounties > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!file) {
      setError('Please choose a file to upload.');
      return;
    }
    if (!wallet.publicKey) {
      setError('Connect your wallet first.');
      return;
    }
    if (!checkDailyLimit(DAILY_BOUNTY_LIMIT)) {
      setError(`You have reached your daily limit of ${DAILY_BOUNTY_LIMIT} bounties. Try again tomorrow.`);
      return;
    }
    if (!description.trim()) {
      setError('Description cannot be empty.');
      return;
    }

    try {
      setStatus('Uploading to IPFS...');
      const url = await uploadToPinata(file);

      setStatus('Confirming transaction...');
      await createBounty(description, reward, url);

      // Increment the daily count after successful submission
      incrementDailyCount();

      setStatus('');
      setSuccess('Success! Bounty posted.');
      setDescription('');
      setReward(0.1);
      setFile(null);
    } catch (err: any) {
      setStatus('');
      setError(err?.message || 'Something went wrong');
    }
  };

  return (
    <div className="w-full max-w-xl space-y-4 rounded-lg border border-zinc-800 bg-zinc-900/60 p-6 shadow-xl">
      <div>
        <h2 className="text-xl font-semibold text-white">Create Bounty</h2>
        <p className="text-xs text-zinc-400 mt-1">
          Daily limit: {dailyCount}/{DAILY_BOUNTY_LIMIT} bounties used
        </p>
      </div>

      {!canSubmit && (
        <div className="rounded-md bg-red-900/30 border border-red-800 p-3">
          <p className="text-xs font-semibold text-red-300">
            ⚠️ Daily limit reached. Try again tomorrow.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm text-zinc-300">Description</label>
          <textarea
            className="w-full rounded-md border border-zinc-700 bg-zinc-900 p-3 text-sm text-white focus:border-emerald-500 focus:outline-none"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What do you want collected?"
            disabled={!canSubmit}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-zinc-300">Reward (SOL)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            className="w-full rounded-md border border-zinc-700 bg-zinc-900 p-3 text-sm text-white focus:border-emerald-500 focus:outline-none disabled:opacity-60"
            value={reward}
            onChange={(e) => setReward(parseFloat(e.target.value) || 0)}
            disabled={!canSubmit}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-zinc-300">Reference Image/Video</label>
          <input
            type="file"
            accept="image/*,video/*"
            className="w-full text-sm text-zinc-200 disabled:opacity-60"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            disabled={!canSubmit}
          />
        </div>

        {status && <p className="text-sm text-emerald-400">{status}</p>}
        {error && <p className="text-sm text-red-400">{error}</p>}
        {success && <p className="text-sm text-emerald-400">{success}</p>}

        <button
          type="submit"
          className="w-full rounded-md bg-emerald-500 px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 disabled:opacity-60"
          disabled={isSubmitting || !canSubmit}
        >
          {isSubmitting ? 'Working...' : `Post Bounty (${remainingBounties} remaining)`}
        </button>
      </form>
    </div>
  );
};

export default CreateBountyForm;
