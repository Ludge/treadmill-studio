'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useWorkoutHistory } from '@/lib/hooks/useWorkoutHistory';
import { ACTIVE_WORKOUT_STORAGE_KEY } from '@/lib/constants';
import type { WorkoutSession } from '@/lib/types';
import { CheckCircle, Flame, Gauge, Home, History } from 'lucide-react';

interface WorkoutSummaryProps {
  sessionId: string;
}

export function WorkoutSummary({ sessionId }: WorkoutSummaryProps) {
  const router = useRouter();
  const { addWorkoutToHistory } = useWorkoutHistory();
  const [session, setSession] = useState<WorkoutSession | null>(null);

  useEffect(() => {
    const savedStateRaw = localStorage.getItem(ACTIVE_WORKOUT_STORAGE_KEY);
    if (savedStateRaw) {
      const savedState = JSON.parse(savedStateRaw);
      
      const newSession: WorkoutSession = {
        id: sessionId,
        planId: savedState.planId,
        planName: savedState.planName || 'Workout', // Fallback name
        date: new Date().toISOString(),
        totalDuration: savedState.totalTime,
        totalDistance: savedState.distance,
        caloriesBurned: savedState.calories,
      };

      setSession(newSession);
      addWorkoutToHistory(newSession);
      localStorage.removeItem(ACTIVE_WORKOUT_STORAGE_KEY);
    } else {
      // If there's no active session, maybe redirect or show an error
      // For now, let's assume this page is only reached legitimately.
      // Could also try to find the session in history if page is reloaded
    }
  }, [sessionId, addWorkoutToHistory, router]);
  
  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return `${h > 0 ? h + 'h ' : ''}${m}m ${s}s`;
  };

  if (!session) {
    return <div>Loading summary...</div>;
  }

  return (
    <Card className="w-full max-w-2xl text-center">
      <CardHeader>
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle className="h-10 w-10" />
        </div>
        <CardTitle className="font-headline text-4xl mt-4">Workout Complete!</CardTitle>
        <CardDescription>
          Great job on finishing your {session.planName} workout.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm font-medium text-muted-foreground">TOTAL TIME</p>
                <p className="text-4xl font-bold">{formatTime(session.totalDuration)}</p>
            </div>
             <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm font-medium text-muted-foreground flex items-center justify-center gap-1"><Gauge className="h-4 w-4" /> DISTANCE</p>
                <p className="text-4xl font-bold">{session.totalDistance.toFixed(2)} <span className="text-xl">mi</span></p>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm font-medium text-muted-foreground flex items-center justify-center gap-1"><Flame className="h-4 w-4" /> CALORIES</p>
                <p className="text-4xl font-bold">{Math.round(session.caloriesBurned)}</p>
            </div>
        </div>

        <div className="flex justify-center gap-4 pt-4">
          <Link href="/" passHref>
            <Button size="lg" variant="outline">
              <Home className="mr-2 h-4 w-4" /> Go Home
            </Button>
          </Link>
          <Link href="/history" passHref>
            <Button size="lg">
              <History className="mr-2 h-4 w-4" /> View History
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
