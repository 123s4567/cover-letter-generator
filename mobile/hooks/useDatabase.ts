import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
  target: string;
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
    const loadData = async () => {
      try {
        const storedProfile = await AsyncStorage.getItem('@cl_gen_profile');
        if (storedProfile) {
          setProfileState(JSON.parse(storedProfile));
        }
        
        const storedHistory = await AsyncStorage.getItem('@cl_gen_history');
        if (storedHistory) {
          setHistoryState(JSON.parse(storedHistory));
        }
      } catch (e) {
        console.error('Failed to load database:', e);
      } finally {
        setIsLoaded(true);
      }
    };
    
    loadData();
  }, []);

  const saveProfile = async (newProfile: UserProfile) => {
    const updated = { ...newProfile, isInitialized: true };
    setProfileState(updated);
    await AsyncStorage.setItem('@cl_gen_profile', JSON.stringify(updated));
  };

  const addHistory = async (entry: Omit<GenerationHistory, 'id' | 'date'>) => {
    const newEntry: GenerationHistory = {
      ...entry,
      id: Math.random().toString(36).substring(2, 9),
      date: new Date().toISOString(),
    };
    const updatedHistory = [newEntry, ...history];
    setHistoryState(updatedHistory);
    await AsyncStorage.setItem('@cl_gen_history', JSON.stringify(updatedHistory));
  };

  const clearHistory = async () => {
    setHistoryState([]);
    await AsyncStorage.removeItem('@cl_gen_history');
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
