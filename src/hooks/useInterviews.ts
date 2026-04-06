'use client';

import { useState, useEffect } from 'react';
import { Interview } from '@/lib/types';

const STORAGE_KEY = 'interview-tracker-data';

export function useInterviews() {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setInterviews(JSON.parse(stored));
      } catch {
        // corrupted data, reset
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setIsLoaded(true);
  }, []);

  const persist = (updated: Interview[]) => {
    setInterviews(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const addInterview = (data: Omit<Interview, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    const newInterview: Interview = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    persist([...interviews, newInterview]);
    return newInterview;
  };

  const updateInterview = (id: string, data: Partial<Interview>) => {
    persist(
      interviews.map((i) =>
        i.id === id ? { ...i, ...data, updatedAt: new Date().toISOString() } : i
      )
    );
  };

  const deleteInterview = (id: string) => {
    persist(interviews.filter((i) => i.id !== id));
  };

  const getInterview = (id: string) => interviews.find((i) => i.id === id);

  return { interviews, isLoaded, addInterview, updateInterview, deleteInterview, getInterview };
}
