import { createContext, useContext } from 'react';

export const NexusContext = createContext(null);

export function useNexus() {
  const ctx = useContext(NexusContext);
  if (!ctx) {
    throw new Error('useNexus must be used within NexusProvider');
  }
  return ctx;
}
