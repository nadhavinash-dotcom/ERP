import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Region = 'global' | 'india';

interface RegionContextType {
  region: Region;
  setRegion: (region: Region) => void;
  currencySymbol: string;
  currencyCode: string;
}

const RegionContext = createContext<RegionContextType | undefined>(undefined);

export const RegionProvider = ({ children }: { children: ReactNode }) => {
  const [region, setRegion] = useState<Region>('global');

  const currencySymbol = region === 'india' ? '₹' : '$';
  const currencyCode = region === 'india' ? 'INR' : 'USD';

  return (
    <RegionContext.Provider value={{ region, setRegion, currencySymbol, currencyCode }}>
      {children}
    </RegionContext.Provider>
  );
};

export const useRegion = () => {
  const context = useContext(RegionContext);
  if (context === undefined) {
    throw new Error('useRegion must be used within a RegionProvider');
  }
  return context;
};
