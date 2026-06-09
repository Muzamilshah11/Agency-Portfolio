'use client';

import { createContext, useContext, ReactNode, useState, useEffect } from 'react';
import { Settings as SettingsType } from '@prisma/client';

interface SettingsContextType {
  settings: SettingsType | null;
  currencySymbol: string;
  updateSettings: (newSettings: SettingsType) => void;
  loading: boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SettingsType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSettings() {
      try {
        const response = await fetch('/api/admin/settings');
        if (response.ok) {
          const contentType = response.headers.get('content-type');
          if (contentType?.includes('application/json')) {
            const data = await response.json();
            setSettings(data);
          }
        }
      } catch (error) {
        console.error('Error fetching settings:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchSettings();
  }, []);

  const updateSettings = (newSettings: SettingsType) => {
    setSettings(newSettings);
  };

  // Get currency symbol based on currency code
  const getCurrencySymbol = (currencyCode: string) => {
    const currencySymbols: Record<string, string> = {
      PKR: 'Rs. ',
      USD: '$ ',
      EUR: '€ ',
      GBP: '£ ',
      INR: '₹ ',
    };
    return currencySymbols[currencyCode] || currencyCode + ' ';
  };

  const currencySymbol = settings ? getCurrencySymbol(settings.currencyCode) : 'Rs. ';

  const value = {
    settings,
    currencySymbol,
    updateSettings,
    loading,
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}