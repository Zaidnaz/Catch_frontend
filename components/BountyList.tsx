"use client";

import { useGlobalState } from '@/context/store';
import { Submission } from './Submission';

export const BountyList = () => {
  const { bounties, role } = useGlobalState();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {bounties.map((bounty) => (
        <div key={bounty.publicKey} className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800 hover:border-emerald-500/30 transition-colors">
          <div className="mb-3">
            <h3 className="text-lg font-semibold text-white mb-1">{bounty.title}</h3>
            <p className="text-sm text-zinc-400 line-clamp-2">{bounty.description}</p>
          </div>
          
          <div className="flex justify-between items-center mb-4 pt-3 border-t border-zinc-800">
            <span className="text-sm font-semibold text-emerald-400">
              {bounty.reward / 1_000_000_000} SOL
            </span>
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${
              bounty.status === 'Open' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
              bounty.status === 'Submitted' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
              'bg-zinc-700/10 text-zinc-400 border border-zinc-700/20'
            }`}>
              {bounty.status}
            </span>
          </div>
          
          {role === 'worker' && bounty.status === 'Open' && (
            <Submission bounty={bounty} />
          )}
          
          {role === 'creator' && (
             <div className="text-xs text-zinc-500 text-center mt-2 p-2 rounded bg-zinc-800/50">
                {bounty.status === 'Submitted' ? 'Pending Review' : 'Your Bounty'}
             </div>
          )}
        </div>
      ))}
      {bounties.length === 0 && (
        <div className="col-span-full text-center text-zinc-500 py-8 text-sm">
          No bounties available yet
        </div>
      )}
    </div>
  );
};
