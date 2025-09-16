'use client';

import { useLocalStorage } from './useLocalStorage';
import type { WorkoutPlan } from '@/lib/types';
import { WORKOUTS_STORAGE_KEY } from '@/lib/constants';
import { useCallback } from 'react';

const defaultWorkouts: WorkoutPlan[] = [
  {
    id: 'quick-start-1',
    name: 'Quick Start',
    intervals: [
      { id: '1', name: 'Warm-up', duration: 300, speed: 3.0 },
      { id: '2', name: 'Run', duration: 1200, speed: 5.0 },
      { id: '3', name: 'Cooldown', duration: 300, speed: 3.0 },
    ],
  },
  {
    id: 'interval-beginner-1',
    name: 'Beginner Intervals',
    intervals: [
      { id: '1', name: 'Warm-up', duration: 300, speed: 3.5 },
      { id: '2', name: 'Jog', duration: 120, speed: 4.5 },
      { id: '3', name: 'Walk', duration: 120, speed: 3.0 },
      { id: '4', name: 'Jog', duration: 120, speed: 4.5 },
      { id: '5', name: 'Walk', duration: 120, speed: 3.0 },
      { id: '6', name: 'Jog', duration: 120, speed: 4.5 },
      { id: '7', name: 'Cooldown', duration: 300, speed: 2.5 },
    ],
  },
];

export function useWorkouts() {
  const [workouts, setWorkouts] = useLocalStorage<WorkoutPlan[]>(WORKOUTS_STORAGE_KEY, defaultWorkouts);

  const addWorkout = useCallback((workout: WorkoutPlan) => {
    setWorkouts((prev) => [...prev, workout]);
  }, [setWorkouts]);

  const updateWorkout = useCallback((updatedWorkout: WorkoutPlan) => {
    setWorkouts((prev) => prev.map((w) => (w.id === updatedWorkout.id ? updatedWorkout : w)));
  }, [setWorkouts]);

  const deleteWorkout = useCallback((workoutId: string) => {
    setWorkouts((prev) => prev.filter((w) => w.id !== workoutId));
  }, [setWorkouts]);
  
  const getWorkoutById = useCallback((id: string) => {
    return workouts.find(w => w.id === id);
  }, [workouts]);

  return { workouts, addWorkout, updateWorkout, deleteWorkout, getWorkoutById };
}
