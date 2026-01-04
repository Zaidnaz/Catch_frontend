"use client";

import Link from 'next/link';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { AppWalletProvider } from '@/components/AppWalletProvider';
import { GlobalProvider } from '@/context/store';
import { ThemeProvider } from '@/context/ThemeContext';
import { ArrowLeft, CheckCircle, XCircle, Clock, Zap, Loader2 } from 'lucide-react';
import { useState } from 'react';

interface Submission {
  id: string;
  workerName: string;
  bountyTitle: string;
  submissionUrl: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
  reward: number;
  fileName: string;
  fileType: string;
  filePreview?: string;
}

interface ValidationResult {
  status: 'approved' | 'rejected';
  reasoning: string;
  confidence: number;
}

const ValidationContent = () => {
  // Mock submissions pending validation
  const [submissions, setSubmissions] = useState<Submission[]>([
    {
      id: '1',
      workerName: 'alex_worker',
      bountyTitle: 'Label 100 images',
      submissionUrl: 'ipfs://QmExample1',
      submittedAt: '2 hours ago',
      status: 'pending',
      reward: 5.0,
      fileName: 'labeled_images.zip',
      fileType: 'application/zip',
      filePreview: 'Archive containing 100 labeled images organized in folders',
    },
    {
      id: '2',
      workerName: 'crypto_dev',
      bountyTitle: 'Build API wrapper',
      submissionUrl: 'ipfs://QmExample2',
      submittedAt: '4 hours ago',
      status: 'pending',
      reward: 12.5,
      fileName: 'api_wrapper.py',
      fileType: 'text/x-python',
      filePreview: 'import requests\nimport json\n\nclass APIWrapper:\n    def __init__(self, api_key):\n        self.api_key = api_key\n        self.base_url = "https://api.example.com"\n    \n    def fetch_data(self, endpoint):\n        headers = {"Authorization": f"Bearer {self.api_key}"}\n        response = requests.get(f"{self.base_url}/{endpoint}", headers=headers)\n        return response.json()',
    },
  ]);

  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);
  const [validatingWithAI, setValidatingWithAI] = useState(false);
  const [processingFunds, setProcessingFunds] = useState(false);

  const handleManualValidation = (submission: Submission, approved: boolean) => {
    setValidationResult({
      status: approved ? 'approved' : 'rejected',
      reasoning: approved 
        ? 'Work meets all requirements and quality standards.'
        : 'Submission does not match bounty requirements.',
      confidence: approved ? 95 : 85,
    });
  };

  const handleAIValidation = async (submission: Submission) => {
    setValidatingWithAI(true);
    // Simulate AI validation
    await new Promise(resolve => setTimeout(resolve, 2000));
    setValidationResult({
      status: 'approved',
      reasoning: 'AI validation confirms work quality and requirement compliance. Model confidence: 92%',
      confidence: 92,
    });
    setValidatingWithAI(false);
  };

  const handleApproveAndFund = async (submission: Submission) => {
    setProcessingFunds(true);
    // Simulate fund transfer
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setSubmissions(submissions.map(s => 
      s.id === submission.id ? { ...s, status: 'approved' } : s
    ));
    
    setSelectedSubmission(null);
    setValidationResult(null);
    setProcessingFunds(false);
    alert(`✅ Funds (${submission.reward} SOL) sent to ${submission.workerName}`);
  };

  const handleReject = (submission: Submission) => {
    setSubmissions(submissions.map(s => 
      s.id === submission.id ? { ...s, status: 'rejected' } : s
    ));
    setSelectedSubmission(null);
    setValidationResult(null);
  };

  const pendingCount = submissions.filter(s => s.status === 'pending').length;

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
            <Link href="/creator" className="flex items-center space-x-2 text-emerald-500 hover:text-emerald-400 transition-colors text-sm">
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
                <Clock className="w-4 h-4 text-emerald-500" />
              </div>
              <div>
                <h1 className="text-4xl font-bold">Validate Submissions</h1>
                <p className="text-zinc-400 mt-1">Review and approve worker submissions</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="rounded-lg bg-zinc-900/50 border border-zinc-800 p-4">
                <div className="text-sm text-zinc-400 mb-1">Pending Review</div>
                <div className="text-2xl font-bold text-emerald-500">{pendingCount}</div>
              </div>
              <div className="rounded-lg bg-zinc-900/50 border border-zinc-800 p-4">
                <div className="text-sm text-zinc-400 mb-1">Approved</div>
                <div className="text-2xl font-bold text-green-500">{submissions.filter(s => s.status === 'approved').length}</div>
              </div>
              <div className="rounded-lg bg-zinc-900/50 border border-zinc-800 p-4">
                <div className="text-sm text-zinc-400 mb-1">Rejected</div>
                <div className="text-2xl font-bold text-red-500">{submissions.filter(s => s.status === 'rejected').length}</div>
              </div>
            </div>
          </div>

          {/* Submissions Grid */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Pending Submissions</h2>
            <div className="grid gap-4">
              {submissions.map((submission) => (
                <div
                  key={submission.id}
                  className={`rounded-lg border p-6 transition-all ${
                    submission.status === 'pending'
                      ? 'bg-zinc-900/50 border-zinc-800 hover:border-emerald-500/30 cursor-pointer'
                      : submission.status === 'approved'
                      ? 'bg-green-500/5 border-green-500/30'
                      : 'bg-red-500/5 border-red-500/30'
                  }`}
                  onClick={() => submission.status === 'pending' && setSelectedSubmission(submission)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold">{submission.bountyTitle}</h3>
                        <span className="text-emerald-500 font-bold">{submission.reward} SOL</span>
                      </div>
                      <div className="text-sm text-zinc-400">
                        From: <span className="text-zinc-300">{submission.workerName}</span>
                      </div>
                      <div className="text-sm text-zinc-500 mt-2">Submitted {submission.submittedAt}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {submission.status === 'pending' && (
                        <span className="px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-xs font-medium">
                          Pending
                        </span>
                      )}
                      {submission.status === 'approved' && (
                        <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-medium">
                          <CheckCircle className="w-3 h-3" />
                          Approved
                        </div>
                      )}
                      {submission.status === 'rejected' && (
                        <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-medium">
                          <XCircle className="w-3 h-3" />
                          Rejected
                        </div>
                      )}
                    </div>
                  </div>

                  {selectedSubmission?.id === submission.id && submission.status === 'pending' && (
                    <div className="mt-4 p-4 bg-black/50 rounded-lg border border-zinc-700 space-y-4">
                      {/* Uploaded Work Preview */}
                      <div className="p-4 bg-zinc-900/50 rounded-lg border border-zinc-800">
                        <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                          📎 Uploaded Work
                        </h3>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-black/50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                                <span className="text-lg">
                                  {submission.fileType.includes('zip') ? '📦' : 
                                   submission.fileType.includes('python') ? '🐍' :
                                   submission.fileType.includes('image') ? '🖼️' :
                                   submission.fileType.includes('pdf') ? '📄' : '📎'}
                                </span>
                              </div>
                              <div>
                                <p className="font-medium text-sm">{submission.fileName}</p>
                                <p className="text-xs text-zinc-500">{submission.fileType}</p>
                              </div>
                            </div>
                            <a 
                              href={submission.submissionUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-lg hover:bg-emerald-500/20 transition-colors text-xs font-medium text-emerald-400"
                            >
                              View Full
                            </a>
                          </div>
                          
                          {submission.filePreview && (
                            <div className="p-4 bg-black/50 rounded-lg border border-zinc-800">
                              <p className="text-xs text-zinc-500 mb-2">Preview:</p>
                              <pre className="text-xs text-zinc-300 overflow-x-auto whitespace-pre-wrap font-mono">
                                {submission.filePreview}
                              </pre>
                            </div>
                          )}
                          
                          <div className="p-3 bg-zinc-900/50 rounded border border-zinc-800">
                            <p className="text-xs text-zinc-500 mb-1">IPFS URL:</p>
                            <p className="text-xs text-zinc-300 font-mono break-all">{submission.submissionUrl}</p>
                          </div>
                        </div>
                      </div>

                      {/* Validation Options */}
                      <div>
                        <p className="text-sm font-medium mb-3">Validation Method:</p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleManualValidation(submission, true)}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg hover:bg-emerald-500/20 transition-colors text-sm font-medium"
                          >
                            <CheckCircle className="w-4 h-4" />
                            Manual Approve
                          </button>
                          <button
                            onClick={() => handleManualValidation(submission, false)}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-lg hover:bg-red-500/20 transition-colors text-sm font-medium"
                          >
                            <XCircle className="w-4 h-4" />
                            Manual Reject
                          </button>
                          <button
                            onClick={() => handleAIValidation(submission)}
                            disabled={validatingWithAI}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-lg hover:bg-purple-500/20 disabled:opacity-50 transition-colors text-sm font-medium"
                          >
                            {validatingWithAI ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                Validating...
                              </>
                            ) : (
                              <>
                                <Zap className="w-4 h-4" />
                                AI Validate
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Validation Result */}
                      {validationResult && (
                        <div
                          className={`p-4 rounded-lg border ${
                            validationResult.status === 'approved'
                              ? 'bg-green-500/10 border-green-500/30'
                              : 'bg-red-500/10 border-red-500/30'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            {validationResult.status === 'approved' ? (
                              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                            ) : (
                              <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                            )}
                            <div className="flex-1">
                              <p className="font-semibold mb-1">
                                {validationResult.status === 'approved' ? 'Approved' : 'Rejected'}
                              </p>
                              <p className="text-sm text-zinc-300 mb-2">
                                {validationResult.reasoning}
                              </p>
                              <p className="text-xs text-zinc-400">
                                Confidence: {validationResult.confidence}%
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Action Buttons */}
                      {validationResult && (
                        <div className="flex gap-3 pt-2">
                          {validationResult.status === 'approved' && (
                            <button
                              onClick={() => handleApproveAndFund(submission)}
                              disabled={processingFunds}
                              className="flex-1 flex justify-center items-center gap-2 bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-700 text-black font-semibold py-2 px-4 rounded-lg disabled:cursor-not-allowed transition-colors text-sm"
                            >
                              {processingFunds ? (
                                <>
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                  Sending Funds...
                                </>
                              ) : (
                                `Approve & Send ${submission.reward} SOL`
                              )}
                            </button>
                          )}
                          {validationResult.status === 'rejected' && (
                            <button
                              onClick={() => handleReject(submission)}
                              className="flex-1 bg-red-500 hover:bg-red-400 text-black font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
                            >
                              Confirm Rejection
                            </button>
                          )}
                          <button
                            onClick={() => {
                              setValidationResult(null);
                            }}
                            className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {submissions.filter(s => s.status === 'pending').length === 0 && (
              <div className="rounded-lg bg-zinc-900/50 border border-zinc-800 p-8 text-center">
                <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-4 opacity-50" />
                <p className="text-zinc-400">No pending submissions</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default function ValidationPage() {
  return (
    <AppWalletProvider>
      <ThemeProvider>
        <GlobalProvider>
          <ValidationContent />
        </GlobalProvider>
      </ThemeProvider>
    </AppWalletProvider>
  );
}
