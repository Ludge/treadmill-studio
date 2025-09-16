'use client';

import { useLocalStorage } from './useLocalStorage';
import type { WorkoutSession } from '@/lib/types';
import { WORKOUT_HISTORY_STORAGE_KEY } from '@/lib/constants';
import { useCallback } from 'react';

export function useWorkoutHistory() {
  const [history, setHistory] = useLocalStorage<WorkoutSession[]>(WORKOUT_HISTORY_STORAGE_KEY, []);

  const addWorkoutToHistory = useCallback((session: WorkoutSession) => {
    setHistory((prev) => [session, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  }, [setHistory]);

  const getSessionById = useCallback((id: string) => {
    return history.find(s => s.id === id);
  }, [history]);

  return { history, addWorkoutToHistory, getSessionById };
}
