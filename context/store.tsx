import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Bounty {
  publicKey: string;
  title: string;
  description: string;
  reward: number;
  requester: string;
  verifier: string;
  status: 'Open' | 'Submitted' | 'Approved' | 'Rejected';
  submissionUrl?: string;
}

interface GlobalState {
  role: 'creator' | 'worker';
  setRole: (role: 'creator' | 'worker') => void;
  bounties: Bounty[];
  setBounties: (bounties: Bounty[]) => void;
  refreshBounties: () => Promise<void>;
}

const GlobalContext = createContext<GlobalState | undefined>(undefined);

export const GlobalProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRole] = useState<'creator' | 'worker'>('worker');
  const [bounties, setBounties] = useState<Bounty[]>([]);

  const refreshBounties = async () => {
    // Placeholder for fetching from chain
    console.log("Fetching bounties...");
  };

  return (
    <GlobalContext.Provider value={{ role, setRole, bounties, setBounties, refreshBounties }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalState = () => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error('useGlobalState must be used within a GlobalProvider');
  }
  return context;
};
