"use client";

import { useState } from 'react';
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { PublicKey } from '@solana/web3.js';
import { createBounty, getProgram } from '@/utils/program';
import { useGlobalState } from '@/context/store';
import { Loader2 } from 'lucide-react';

export const BountyCreation = () => {
  const { connection } = useConnection();
  const wallet = useWallet();
  const { setBounties } = useGlobalState();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [reward, setReward] = useState('');
  const [useAI, setUseAI] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCreateBounty = async () => {
    if (!wallet.publicKey || !title || !description || !reward) {
      alert('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const program = getProgram(connection, wallet);
      const bountyPubkey = await createBounty(
        program,
        wallet,
        title,
        description,
        parseFloat(reward),
        useAI
      );

      setBounties([{
        publicKey: bountyPubkey.toBase58(),
        title,
        description,
        reward: parseFloat(reward),
        requester: wallet.publicKey?.toBase58() || '',
        verifier: '',
        status: 'Open',
      }]);

      setTitle('');
      setDescription('');
      setReward('');
      setUseAI(false);
      alert('Bounty created successfully!');
    } catch (error) {
      console.error(error);
      alert('Error creating bounty: ' + (error as any).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">Title</label>
        <input 
          type="text" 
          placeholder="e.g. Label 100 images" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">Description</label>
        <textarea 
          placeholder="Detailed instructions..." 
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">Reward (SOL)</label>
        <input 
          type="number" 
          step="0.1"
          placeholder="e.g. 5.0" 
          value={reward}
          onChange={(e) => setReward(e.target.value)}
          className="w-full px-3 py-2 bg-zinc-900/50 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 text-sm"
        />
      </div>

      <label className="flex items-center space-x-3 p-3 rounded-lg bg-zinc-900/30 border border-zinc-800 cursor-pointer hover:bg-zinc-900/50 transition-colors">
        <input 
          type="checkbox" 
          checked={useAI}
          onChange={(e) => setUseAI(e.target.checked)}
          className="w-4 h-4 rounded border-zinc-700 bg-zinc-900 accent-emerald-500 cursor-pointer"
        />
        <span className="text-sm text-zinc-300">Require AI validation</span>
      </label>

      <button 
        onClick={handleCreateBounty}
        disabled={loading}
        className="w-full flex justify-center items-center bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-700 text-black font-semibold py-2 px-4 rounded-lg disabled:cursor-not-allowed transition-colors text-sm"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
            Creating...
          </>
        ) : (
          'Create Bounty'
        )}
      </button>
    </div>
  );
};
