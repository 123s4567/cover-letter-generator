import { useState, useEffect } from 'react';

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  isInitialized: boolean;
}

export interface GenerationHistory {
  id: string;
  date: string;
  mode: 'SINGLE' | 'BATCH';
  target: string; // Target Company or 'N/A'
  count: number;
  status: 'SUCCESS' | 'FAILED';
}

const DEFAULT_PROFILE: UserProfile = {
  name: '',
  email: '',
  phone: '',
  linkedin: '',
  github: '',
  isInitialized: false,
};

export const useDatabase = () => {
  const [profile, setProfileState] = useState<UserProfile>(DEFAULT_PROFILE);
  const [history, setHistoryState] = useState<GenerationHistory[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Load data on mount
    const storedProfile = localStorage.getItem('cl_gen_profile');
    if (storedProfile) {
      setProfileState(JSON.parse(storedProfile));
    }
    
    const storedHistory = localStorage.getItem('cl_gen_history');
    if (storedHistory) {
      setHistoryState(JSON.parse(storedHistory));
    }
    
    setIsLoaded(true);
  }, []);

  const saveProfile = (newProfile: UserProfile) => {
    const updated = { ...newProfile, isInitialized: true };
    setProfileState(updated);
    localStorage.setItem('cl_gen_profile', JSON.stringify(updated));
  };

  const addHistory = (entry: Omit<GenerationHistory, 'id' | 'date'>) => {
    const newEntry: GenerationHistory = {
      ...entry,
      id: Math.random().toString(36).substring(2, 9),
      date: new Date().toISOString(),
    };
    const updatedHistory = [newEntry, ...history];
    setHistoryState(updatedHistory);
    localStorage.setItem('cl_gen_history', JSON.stringify(updatedHistory));
  };

  const clearHistory = () => {
    setHistoryState([]);
    localStorage.removeItem('cl_gen_history');
  };

  return {
    isLoaded,
    profile,
    history,
    saveProfile,
    addHistory,
    clearHistory
  };
};
