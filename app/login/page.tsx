"use client";

import Link from 'next/link';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { AppWalletProvider } from '@/components/AppWalletProvider';
import { GlobalProvider } from '@/context/store';
import { ThemeProvider } from '@/context/ThemeContext';
import { useWallet } from '@solana/wallet-adapter-react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, Wallet, CheckCircle, AlertCircle } from 'lucide-react';

const LoginContent = () => {
  const { publicKey, connected } = useWallet();
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check if user already logged in
    const savedUser = localStorage.getItem('catch_username');
    const savedWallet = localStorage.getItem('catch_wallet');
    if (savedUser && savedWallet && connected && publicKey?.toBase58() === savedWallet) {
      router.push('/dashboard');
    }
  }, [connected, publicKey, router]);

  const handleLogin = async () => {
    setError('');
    
    if (!connected || !publicKey) {
      setError('Please connect your wallet first');
      return;
    }

    if (!username.trim()) {
      setError('Please enter your username');
      return;
    }

    if (username.length < 3) {
      setError('Username must be at least 3 characters');
      return;
    }

    if (username.length > 20) {
      setError('Username must be less than 20 characters');
      return;
    }

    setLoading(true);
    
    // Simulate registration/login
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Save to localStorage (in real app, this would be backend)
    localStorage.setItem('catch_username', username);
    localStorage.setItem('catch_wallet', publicKey.toBase58());
    
    setLoading(false);
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      {/* Grid Background */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(16 185 129 / 0.15) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center font-bold text-black text-xl shadow-lg shadow-emerald-500/20">
              C
            </div>
            <span className="text-3xl font-bold">CATCH</span>
          </div>
          <p className="text-zinc-400 text-sm">Crowdsourced AI Training on Solana</p>
        </div>

        {/* Card */}
        <div className="relative rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-xl p-8 shadow-2xl">
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent pointer-events-none"></div>
          
          <div className="relative space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
              <p className="text-sm text-zinc-400">Connect your wallet and create your profile</p>
            </div>

            {/* Wallet Connection */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-zinc-300">
                <div className="flex items-center gap-2 mb-2">
                  <Wallet className="w-4 h-4 text-emerald-500" />
                  Solana Wallet
                </div>
              </label>
              <div className="relative">
                <WalletMultiButton className="!w-full !bg-emerald-500 !hover:bg-emerald-400 !text-black !font-semibold !rounded-lg !text-sm !h-12 !transition-all" />
                {connected && publicKey && (
                  <div className="absolute -right-2 -top-2">
                    <CheckCircle className="w-5 h-5 text-green-400 bg-black rounded-full" />
                  </div>
                )}
              </div>
              {connected && publicKey && (
                <p className="text-xs text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5" />
                  Connected: {publicKey.toBase58().slice(0, 4)}...{publicKey.toBase58().slice(-4)}
                </p>
              )}
            </div>

            {/* Username Input */}
            <div className="space-y-3">
              <label className="block text-sm font-medium text-zinc-300">
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-emerald-500" />
                  Username
                </div>
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError('');
                }}
                placeholder="Enter your username"
                className="w-full px-4 py-3 bg-black/50 border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                disabled={!connected}
              />
              <p className="text-xs text-zinc-500">This name will be visible to others on the platform</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            {/* Continue Button */}
            <button
              onClick={handleLogin}
              disabled={!connected || !username || loading}
              className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-800 disabled:text-zinc-500 text-black font-bold py-3 rounded-lg transition-all disabled:cursor-not-allowed shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 disabled:shadow-none"
            >
              {loading ? 'Creating Profile...' : 'Continue to Dashboard'}
            </button>

            {/* Info */}
            <div className="pt-4 border-t border-zinc-800">
              <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-4">
                <h3 className="text-sm font-semibold text-emerald-400 mb-2">🚀 Why CATCH?</h3>
                <ul className="space-y-1.5 text-xs text-zinc-400">
                  <li>• Improve Solana data quality through crowdsourcing</li>
                  <li>• Earn SOL by completing validation tasks</li>
                  <li>• Help build AI training datasets for the ecosystem</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <Link href="/" className="text-sm text-zinc-500 hover:text-emerald-400 transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default function LoginPage() {
  return (
    <AppWalletProvider>
      <ThemeProvider>
        <GlobalProvider>
          <LoginContent />
        </GlobalProvider>
      </ThemeProvider>
    </AppWalletProvider>
  );
}
