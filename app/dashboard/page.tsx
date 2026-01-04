"use client";

import Link from 'next/link';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { AppWalletProvider } from '@/components/AppWalletProvider';
import { GlobalProvider } from '@/context/store';
import { ThemeProvider } from '@/context/ThemeContext';
import { Briefcase, Pen, BarChart3, TrendingUp } from 'lucide-react';

const DashboardContent = () => {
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
      <main className="relative z-10 max-w-6xl mx-auto px-6 py-16">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-zinc-400">Choose your role to get started</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Worker Card */}
            <Link href="/worker" className="group block">
              <div className="relative h-48 rounded-xl border border-zinc-800 bg-zinc-900/50 p-8 hover:border-emerald-500/50 transition-all overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all"></div>
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                      <Briefcase className="w-6 h-6 text-emerald-500" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Worker</h2>
                    <p className="text-zinc-400 text-sm">Complete bounties and earn SOL</p>
                  </div>
                  <div className="text-emerald-500 text-sm font-medium">Get Started</div>
                </div>
              </div>
            </Link>

            {/* Creator Card */}
            <Link href="/creator" className="group block">
              <div className="relative h-48 rounded-xl border border-zinc-800 bg-zinc-900/50 p-8 hover:border-emerald-500/50 transition-all overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all"></div>
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                      <Pen className="w-6 h-6 text-emerald-500" />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Creator</h2>
                    <p className="text-zinc-400 text-sm">Post bounties and find quality workers</p>
                  </div>
                  <div className="text-emerald-500 text-sm font-medium">Get Started</div>
                </div>
              </div>
            </Link>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-4 pt-8">
            <Link href="/contributions" className="flex gap-3 p-4 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-emerald-500/30 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                <BarChart3 className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <div className="font-semibold mb-0.5 text-sm">Contributions</div>
                <div className="text-xs text-zinc-500">Track your work</div>
              </div>
            </Link>

            <Link href="/earnings" className="flex gap-3 p-4 rounded-lg bg-zinc-900/50 border border-zinc-800 hover:border-emerald-500/30 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <div className="font-semibold mb-0.5 text-sm">Earnings</div>
                <div className="text-xs text-zinc-500">View history</div>
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default function DashboardPage() {
  return (
    <AppWalletProvider>
      <ThemeProvider>
        <GlobalProvider>
          <DashboardContent />
        </GlobalProvider>
      </ThemeProvider>
    </AppWalletProvider>
  );
}
