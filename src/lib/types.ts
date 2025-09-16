export type Interval = {
  id: string;
  name: string;
  duration: number; // in seconds
  speed: number; // in mph
};

export type WorkoutPlan = {
  id: string;
  name: string;
  intervals: Interval[];
};

export type WorkoutSession = {
  id: string;
  planId?: string; // Optional for manual entries
  planName: string;
  date: string; // ISO string
  totalDuration: number; // in seconds
  totalDistance: number; // in miles
  caloriesBurned: number;
  notes?: string;
};
