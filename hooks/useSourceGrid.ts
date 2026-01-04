'use client';

import { useMemo, useState } from 'react';
import { AnchorProvider, BN, Idl, Program, Wallet } from '@coral-xyz/anchor';
import { PublicKey, SystemProgram, Keypair, LAMPORTS_PER_SOL, Connection } from '@solana/web3.js';
import { useConnection, useWallet } from '@solana/wallet-adapter-react';

// IDL from the provided anchor.json
const anchorIdl = {
  address: '2MSX8uRhpckxDWceXr88WqBUyDpLxoXGDkdX1PqYDRnF',
  metadata: {
    name: 'anchor',
    version: '0.1.0',
    spec: '0.1.0',
    description: 'Created with Anchor',
  },
  instructions: [
    {
      name: 'approve_solution',
      discriminator: [81, 170, 251, 245, 56, 136, 218, 175],
      accounts: [
        { name: 'bounty', writable: true },
        { name: 'authority', writable: true, signer: true },
        { name: 'requester', writable: true },
        { name: 'solver', writable: true },
      ],
      args: [],
    },
    {
      name: 'cancel_bounty',
      discriminator: [79, 65, 107, 143, 128, 165, 135, 46],
      accounts: [
        { name: 'bounty', writable: true },
        { name: 'requester', writable: true, signer: true },
      ],
      args: [],
    },
    {
      name: 'create_bounty',
      discriminator: [122, 90, 14, 143, 8, 125, 200, 2],
      accounts: [
        { name: 'bounty', writable: true, signer: true },
        { name: 'requester', writable: true, signer: true },
        { name: 'system_program', address: '11111111111111111111111111111111' },
      ],
      args: [
        { name: 'description', type: 'string' },
        { name: 'reward', type: 'u64' },
        { name: 'verifier', type: 'pubkey' },
      ],
    },
    {
      name: 'reject_solution',
      discriminator: [30, 137, 124, 37, 142, 86, 91, 201],
      accounts: [
        { name: 'bounty', writable: true },
        { name: 'authority', writable: true, signer: true },
        { name: 'requester', writable: true },
        { name: 'solver', writable: true },
      ],
      args: [],
    },
    {
      name: 'solve_bounty',
      discriminator: [167, 201, 209, 253, 245, 131, 24, 193],
      accounts: [
        { name: 'bounty', writable: true },
        { name: 'solver', writable: true, signer: true },
      ],
      args: [{ name: 'data_url', type: 'string' }],
    },
  ],
  accounts: [
    { name: 'Bounty', discriminator: [237, 16, 105, 198, 19, 69, 242, 234] },
  ],
  errors: [
    { code: 6000, name: 'NotOpen', msg: 'Bounty is not open for submission.' },
    { code: 6001, name: 'NoSubmission', msg: 'No submission to review.' },
    { code: 6002, name: 'PendingReview', msg: 'Submission is pending review. Reject it first to cancel.' },
    { code: 6003, name: 'NotAuthorized', msg: 'You are not authorized.' },
  ],
  types: [
    {
      name: 'Bounty',
      type: {
        kind: 'struct',
        fields: [
          { name: 'requester', type: 'pubkey' },
          { name: 'verifier', type: 'pubkey' },
          { name: 'description', type: 'string' },
          { name: 'reward', type: 'u64' },
          { name: 'state', type: { defined: { name: 'BountyState' } } },
          { name: 'solver', type: 'pubkey' },
          { name: 'data_url', type: 'string' },
        ],
      },
    },
    {
      name: 'BountyState',
      type: {
        kind: 'enum',
        variants: [{ name: 'Open' }, { name: 'Submitted' }, { name: 'Completed' }],
      },
    },
  ],
} as const satisfies Idl;

const PROGRAM_ID = new PublicKey('2MSX8uRhpckxDWceXr88WqBUyDpLxoXGDkdX1PqYDRnF');

export const useSourceGrid = () => {
  const { connection } = useConnection();
  const wallet = useWallet();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const anchorWallet: Wallet | null = useMemo(() => {
    if (!wallet.publicKey || !wallet.signTransaction || !wallet.signAllTransactions) return null;
    return {
      publicKey: wallet.publicKey,
      signTransaction: wallet.signTransaction,
      signAllTransactions: wallet.signAllTransactions,
    } as Wallet;
  }, [wallet.publicKey, wallet.signTransaction, wallet.signAllTransactions]);

  const provider = useMemo(() => {
    if (!anchorWallet) return null;
    return new AnchorProvider(connection as Connection, anchorWallet, {
      preflightCommitment: 'processed',
    });
  }, [anchorWallet, connection]);

  const program = useMemo(() => {
    if (!provider) return null;
    return new Program(anchorIdl as Idl, PROGRAM_ID, provider);
  }, [provider]);

  const createBounty = async (description: string, rewardSol: number, fileUrl: string, verifier?: PublicKey) => {
    if (!program || !provider || !wallet.publicKey) {
      throw new Error('Wallet not connected');
    }
    if (!description || !fileUrl) {
      throw new Error('Description and file are required');
    }
    setIsSubmitting(true);
    try {
      const fullDescription = `Task: ${description}\nRef: ${fileUrl}`;
      const rewardLamports = new BN(Math.round(rewardSol * LAMPORTS_PER_SOL));
      const bountyKeypair = Keypair.generate();
      const verifierKey = verifier ?? wallet.publicKey;

      await program.methods
        .createBounty(fullDescription, rewardLamports, verifierKey)
        .accounts({
          bounty: bountyKeypair.publicKey,
          requester: wallet.publicKey,
          systemProgram: SystemProgram.programId,
        })
        .signers([bountyKeypair])
        .rpc();

      return bountyKeypair.publicKey;
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateBounty = async (bountyPubkey: PublicKey, newDescription: string, newFileUrl?: string) => {
    if (!program || !wallet.publicKey) {
      throw new Error('Wallet not connected');
    }
    setIsSubmitting(true);
    try {
      const fullDescription = newFileUrl 
        ? `Task: ${newDescription}\nRef: ${newFileUrl}`
        : newDescription;

      // Note: This requires an update_bounty instruction in the program
      // For now, this is a placeholder for frontend integration
      await program.methods
        .updateBounty(fullDescription)
        .accounts({
          bounty: bountyPubkey,
          requester: wallet.publicKey,
        })
        .rpc();

      return bountyPubkey;
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteBounty = async (bountyPubkey: PublicKey) => {
    if (!program || !wallet.publicKey) {
      throw new Error('Wallet not connected');
    }
    setIsSubmitting(true);
    try {
      // Uses the existing cancel_bounty instruction to delete
      await program.methods
        .cancelBounty()
        .accounts({
          bounty: bountyPubkey,
          requester: wallet.publicKey,
        })
        .rpc();

      return bountyPubkey;
    } finally {
      setIsSubmitting(false);
    }
  };

  const checkDailyLimit = (maxBountiesPerDay: number = 5) => {
    if (!wallet.publicKey) return true;

    const storageKey = `bounty_submissions_${wallet.publicKey.toString()}`;
    const today = new Date().toDateString();
    const stored = localStorage.getItem(storageKey);

    let data = { date: today, count: 0 };
    if (stored) {
      data = JSON.parse(stored);
    }

    if (data.date !== today) {
      // New day, reset counter
      data = { date: today, count: 0 };
    }

    return data.count < maxBountiesPerDay;
  };

  const incrementDailyCount = () => {
    if (!wallet.publicKey) return;

    const storageKey = `bounty_submissions_${wallet.publicKey.toString()}`;
    const today = new Date().toDateString();
    const stored = localStorage.getItem(storageKey);

    let data = { date: today, count: 1 };
    if (stored) {
      data = JSON.parse(stored);
      if (data.date === today) {
        data.count += 1;
      } else {
        data = { date: today, count: 1 };
      }
    }

    localStorage.setItem(storageKey, JSON.stringify(data));
  };

  const getDailySubmissionCount = () => {
    if (!wallet.publicKey) return 0;

    const storageKey = `bounty_submissions_${wallet.publicKey.toString()}`;
    const today = new Date().toDateString();
    const stored = localStorage.getItem(storageKey);

    if (!stored) return 0;
    const data = JSON.parse(stored);
    return data.date === today ? data.count : 0;
  };

  const closeBounty = async (bountyPubkey: PublicKey) => {
    if (!program || !wallet.publicKey) {
      throw new Error('Wallet not connected');
    }
    setIsSubmitting(true);
    try {
      // Note: This requires a close_bounty or cancel_bounty instruction in the program
      await program.methods
        .cancelBounty()
        .accounts({
          bounty: bountyPubkey,
          requester: wallet.publicKey,
        })
        .rpc();

      return bountyPubkey;
    } finally {
      setIsSubmitting(false);
    }
  };

  const withdrawBounty = async (bountyPubkey: PublicKey) => {
    if (!program || !wallet.publicKey) {
      throw new Error('Wallet not connected');
    }
    setIsSubmitting(true);
    try {
      // Note: This requires a withdraw instruction in the program
      await program.methods
        .withdrawBounty()
        .accounts({
          bounty: bountyPubkey,
          requester: wallet.publicKey,
        })
        .rpc();

      return bountyPubkey;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    program,
    createBounty,
    updateBounty,
    deleteBounty,
    closeBounty,
    withdrawBounty,
    checkDailyLimit,
    incrementDailyCount,
    getDailySubmissionCount,
    isSubmitting,
    wallet,
  };
};
