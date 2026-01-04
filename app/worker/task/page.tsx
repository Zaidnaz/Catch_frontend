"use client";

import Link from 'next/link';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { AppWalletProvider } from '@/components/AppWalletProvider';
import { GlobalProvider } from '@/context/store';
import { ThemeProvider } from '@/context/ThemeContext';
import { Submission } from '@/components/Submission';
import { ArrowLeft, Briefcase } from 'lucide-react';
import { useState } from 'react';

interface BountyTask {
  id: string;
  title: string;
  description: string;
  reward: number;
  creator: string;
  requiredFor: string;
}

const WorkerTaskContent = () => {
  // Mock bounty task (from the route param, we'd get this in real app)
  const [bounty] = useState<BountyTask>({
    id: '1',
    title: 'Label 100 images',
    description: 'Categorize 100 images into 5 categories: cats, dogs, birds, other animals, and objects. Ensure accuracy and quality.',
    reward: 5.0,
    creator: 'john_creator',
    requiredFor: 'training dataset for AI model',
  });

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
            <Link href="/worker" className="flex items-center space-x-2 text-emerald-500 hover:text-emerald-400 transition-colors text-sm">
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
      <main className="relative z-10 max-w-3xl mx-auto px-6 py-12">
        <div className="space-y-8">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-emerald-500" />
              </div>
              <span className="text-sm text-emerald-400">Trial Task</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">{bounty.title}</h1>
            <div className="flex items-center gap-6 text-sm">
              <div>
                <span className="text-zinc-400">Creator:</span>
                <span className="text-white ml-2 font-semibold">{bounty.creator}</span>
              </div>
              <div>
                <span className="text-zinc-400">Reward:</span>
                <span className="text-emerald-500 ml-2 font-bold text-lg">{bounty.reward} SOL</span>
              </div>
            </div>
          </div>

          {/* Bounty Details */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-8">
            <h2 className="text-xl font-bold mb-4">Task Details</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-zinc-300 mb-2">Description</h3>
                <p className="text-zinc-400 leading-relaxed">{bounty.description}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-zinc-300 mb-2">Purpose</h3>
                <p className="text-zinc-400">This work will be used for: <span className="text-zinc-300">{bounty.requiredFor}</span></p>
              </div>
            </div>
          </div>

          {/* Submission Form */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-8">
            <h2 className="text-xl font-bold mb-6">Submit Your Work</h2>
            <Submission bounty={{
              publicKey: bounty.id,
              title: bounty.title,
              description: bounty.description,
              reward: bounty.reward,
              requester: bounty.creator,
              verifier: '',
              status: 'Open',
            }} />
          </div>

          {/* Info Box */}
          <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <p className="text-sm text-emerald-300">
              💡 <span className="font-semibold">Tip:</span> The creator will validate your submission using manual review or AI validation. Ensure your work meets the requirements for faster approval.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default function WorkerTaskPage() {
  return (
    <AppWalletProvider>
      <ThemeProvider>
        <GlobalProvider>
          <WorkerTaskContent />
        </GlobalProvider>
      </ThemeProvider>
    </AppWalletProvider>
  );
}
