"use client";

import { useState } from 'react';
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { PublicKey } from '@solana/web3.js';
import { solveBounty, getProgram } from '@/utils/program';
import { validateSubmission } from '@/utils/gemini';
import { Bounty } from '@/context/store';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';

export const Submission = ({ bounty }: { bounty: Bounty }) => {
  const { connection } = useConnection();
  const wallet = useWallet();
  const [file, setFile] = useState<File | null>(null);
  const [validating, setValidating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [validationResult, setValidationResult] = useState<any>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setValidationResult(null);
      setValidating(true);
      
      const mockUrl = `File: ${selectedFile.name}`;
      const result = await validateSubmission(bounty.description, mockUrl); 
      setValidationResult(result);
      setValidating(false);
    }
  };

  const handleSubmit = async () => {
    if (!wallet.publicKey || !file) return;
    setSubmitting(true);
    try {
      const dataUrl = `https://ipfs.io/ipfs/QmPlaceholder/${file.name}`; 
      const program = getProgram(connection, wallet);
      await solveBounty(program, wallet, new PublicKey(bounty.publicKey), dataUrl);
      alert("Submission Detected - AI Validating");
    } catch (error) {
      console.error(error);
      alert("Error submitting solution: " + (error as any).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="border border-zinc-700 p-4 rounded-lg bg-zinc-800/50 space-y-3">
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-2">Upload Work</label>
        <input 
          type="file" 
          onChange={handleFileChange} 
          className="block w-full text-sm text-zinc-400 file:mr-4 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-emerald-500 file:text-black hover:file:bg-emerald-400" 
        />
      </div>
      
      {validating && (
        <div className="p-3 bg-yellow-500/10 text-yellow-400 rounded-lg flex items-center text-sm">
          <Loader2 className="animate-spin mr-2 h-4 w-4" />
          AI is validating...
        </div>
      )}
      
      {validationResult && (
        <div className={`p-3 rounded-lg text-sm ${validationResult.status === 'APPROVED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
          <div className="flex items-center mb-1">
            {validationResult.status === 'APPROVED' ? (
              <CheckCircle className="w-4 h-4 mr-2" />
            ) : (
              <XCircle className="w-4 h-4 mr-2" />
            )}
            <p className="font-semibold">{validationResult.status}</p>
          </div>
          <p className="text-xs mt-1 ml-6 opacity-90">{validationResult.reasoning}</p>
          <div className="flex items-center mt-2 ml-6 text-xs opacity-75">
            Confidence: {validationResult.confidence}%
          </div>
        </div>
      )}

      <button 
        onClick={handleSubmit}
        disabled={submitting || validating || (validationResult?.status === 'REJECTED') || !file}
        className="w-full flex justify-center items-center bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-700 text-black font-semibold py-2 px-4 rounded-lg disabled:cursor-not-allowed transition-colors text-sm"
      >
        {submitting ? (
          <>
            <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
            Submitting...
          </>
        ) : (
          "Submit Solution"
        )}
      </button>
    </div>
  );
};
