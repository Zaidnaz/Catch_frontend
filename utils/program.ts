import { Connection, PublicKey } from '@solana/web3.js';
import { Program, AnchorProvider, Idl, BN, web3 } from '@coral-xyz/anchor';

// Placeholder IDL based on the prompt
const IDL = {
  version: "0.1.0",
  name: "catch",
  instructions: [
    {
      name: "createBounty",
      discriminator: [0, 1, 2, 3, 4, 5, 6, 7],
      accounts: [
        { name: "bounty", writable: true, signer: false },
        { name: "requester", writable: true, signer: true },
        { name: "verifier", writable: false, signer: false },
        { name: "systemProgram", writable: false, signer: false },
      ],
      args: [
        { name: "title", type: "string" },
        { name: "description", type: "string" },
        { name: "reward", type: "u64" },
      ],
    },
    {
      name: "solveBounty",
      discriminator: [1, 1, 2, 3, 4, 5, 6, 7],
      accounts: [
        { name: "bounty", writable: true, signer: false },
        { name: "solver", writable: true, signer: true },
      ],
      args: [
        { name: "dataUrl", type: "string" },
      ],
    },
    {
      name: "approveSolution",
      discriminator: [2, 1, 2, 3, 4, 5, 6, 7],
      accounts: [
        { name: "bounty", writable: true, signer: false },
        { name: "authority", writable: false, signer: true },
        { name: "solver", writable: true, signer: false },
      ],
      args: [],
    },
    {
      name: "rejectSolution",
      discriminator: [3, 1, 2, 3, 4, 5, 6, 7],
      accounts: [
        { name: "bounty", writable: true, signer: false },
        { name: "authority", writable: false, signer: true },
      ],
      args: [],
    },
    {
      name: "cancelBounty",
      discriminator: [4, 1, 2, 3, 4, 5, 6, 7],
      accounts: [
        { name: "bounty", writable: true, signer: false },
        { name: "requester", writable: true, signer: true },
      ],
      args: [],
    },
  ],
  accounts: [
    {
      name: "Bounty",
      type: {
        kind: "struct",
        fields: [
          { name: "requester", type: "publicKey" },
          { name: "verifier", type: "publicKey" },
          { name: "reward", type: "u64" },
          { name: "dataUrl", type: "string" },
          { name: "state", type: { defined: "BountyState" } },
        ],
      },
    },
  ],
  types: [
    {
      name: "BountyState",
      type: {
        kind: "enum",
        variants: [
          { name: "Open" },
          { name: "Submitted" },
          { name: "Approved" },
          { name: "Rejected" },
        ],
      },
    },
  ],
};

export const PROGRAM_ID = new PublicKey(process.env.NEXT_PUBLIC_PROGRAM_ID!);
export const AI_BOT_PUBLIC_KEY = new PublicKey(process.env.NEXT_PUBLIC_AI_BOT_PUBLIC_KEY || PublicKey.default);

export const getProgram = (connection: Connection, wallet: any) => {
  const provider = new AnchorProvider(connection, wallet, {
    preflightCommitment: 'processed',
  });
  return new Program(IDL as any, provider);
};

export const createBounty = async (
  program: Program,
  wallet: any,
  title: string,
  description: string,
  reward: number,
  useAI: boolean
) => {
  const bountyAccount = web3.Keypair.generate();
  const verifier = useAI ? AI_BOT_PUBLIC_KEY : wallet.publicKey;

  await program.methods
    .createBounty(title, description, new BN(reward))
    .accounts({
      bounty: bountyAccount.publicKey,
      requester: wallet.publicKey,
      verifier: verifier,
      systemProgram: web3.SystemProgram.programId,
    })
    .signers([bountyAccount])
    .rpc();

  return bountyAccount.publicKey;
};

export const solveBounty = async (
  program: Program,
  wallet: any,
  bountyPublicKey: PublicKey,
  dataUrl: string
) => {
  await program.methods
    .solveBounty(dataUrl)
    .accounts({
      bounty: bountyPublicKey,
      solver: wallet.publicKey,
    })
    .rpc();
};
