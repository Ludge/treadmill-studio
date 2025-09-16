'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import * as Tone from 'tone';
import { useWorkouts } from '@/lib/hooks/useWorkouts';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Flame, Gauge, Pause, Play, Square, Volume2 } from 'lucide-react';
import { getSpeedGuidance } from '@/ai/flows/ai-guidance';
import type { Interval, WorkoutPlan } from '@/lib/types';
import { ACTIVE_WORKOUT_STORAGE_KEY, USER_WEIGHT_KG } from '@/lib/constants';

interface WorkoutRunnerProps {
  planId: string;
}

interface ActiveWorkoutState {
  planId: string;
  currentIntervalIndex: number;
  timeInInterval: number;
  totalTime: number;
  distance: number;
  calories: number;
  status: 'running' | 'paused' | 'stopped';
  guidance: string;
}

export function WorkoutRunner({ planId }: WorkoutRunnerProps) {
  const router = useRouter();
  const { getWorkoutById } = useWorkouts();
  const { toast } = useToast();

  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null);
  const [activeState, setActiveState] = useState<ActiveWorkoutState | null>(null);
  const [isReady, setIsReady] = useState(false);

  // Utility to format time
  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
    const s = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };
  
  // Memoize current interval
  const currentInterval: Interval | null = useMemo(() => {
    if (!workoutPlan || activeState === null) return null;
    return workoutPlan.intervals[activeState.currentIntervalIndex];
  }, [workoutPlan, activeState]);

  // Load and initialize state
  useEffect(() => {
    const plan = getWorkoutById(planId);
    if (!plan) {
      toast({ title: 'Error', description: 'Workout plan not found.', variant: 'destructive' });
      router.push('/');
      return;
    }
    setWorkoutPlan(plan);

    const savedStateRaw = localStorage.getItem(ACTIVE_WORKOUT_STORAGE_KEY);
    if (savedStateRaw) {
      const savedState = JSON.parse(savedStateRaw);
      if (savedState.planId === planId) {
        setActiveState(savedState);
      }
    } else {
       setActiveState({
        planId,
        currentIntervalIndex: 0,
        timeInInterval: 0,
        totalTime: 0,
        distance: 0,
        calories: 0,
        status: 'paused',
        guidance: 'Press play to start your workout!',
      });
    }
    setIsReady(true);
  }, [planId, getWorkoutById, router, toast]);

  // Main timer effect
  useEffect(() => {
    if (!isReady || !activeState || activeState.status !== 'running' || !workoutPlan) {
      return;
    }

    const timer = setInterval(() => {
      setActiveState(prevState => {
        if (!prevState || !workoutPlan) return prevState;

        let { currentIntervalIndex, timeInInterval, totalTime, distance, calories } = prevState;
        const interval = workoutPlan.intervals[currentIntervalIndex];

        totalTime += 1;
        timeInInterval += 1;

        // METs for speed in mph. Rough estimation.
        const mets = interval.speed < 4 ? 3.5 : interval.speed < 6 ? 8.0 : 12.0;
        calories += (mets * USER_WEIGHT_KG * 3.5) / 200 / 60;
        distance += interval.speed / 3600;

        if (timeInInterval >= interval.duration) {
          if (currentIntervalIndex < workoutPlan.intervals.length - 1) {
            currentIntervalIndex += 1;
            timeInInterval = 0;
            // Play sound for interval change
            new Tone.Synth().toDestination().triggerAttackRelease("C5", "8n");
          } else {
            // Workout finished
            handleStop();
            return { ...prevState, status: 'stopped' };
          }
        }
        
        return { ...prevState, currentIntervalIndex, timeInInterval, totalTime, distance, calories };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isReady, activeState, workoutPlan]);
  
  // AI guidance effect
  useEffect(() => {
     if (!isReady || !activeState || activeState.status !== 'running' || !workoutPlan) {
      return;
    }
    
    const guidanceTimer = setInterval(async () => {
      if (!currentInterval || !workoutPlan) return;
      
      const prevInterval = activeState.currentIntervalIndex > 0 ? workoutPlan.intervals[activeState.currentIntervalIndex - 1] : null;

      const input = {
        currentSpeed: prevInterval?.speed || currentInterval.speed,
        targetSpeed: currentInterval.speed,
        intervalName: currentInterval.name,
        timeRemaining: currentInterval.duration - activeState.timeInInterval,
        workoutPlan: JSON.stringify(workoutPlan),
      };
      
      try {
        const result = await getSpeedGuidance(input);
        setActiveState(prev => prev ? {...prev, guidance: result.guidance} : null);
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(result.guidance);
            window.speechSynthesis.speak(utterance);
        }
      } catch (e) {
        console.error("AI guidance failed:", e);
      }
    }, 45000); // Every 45 seconds
    
    return () => clearInterval(guidanceTimer);
  }, [isReady, activeState, currentInterval, workoutPlan]);

  // Save state to localStorage
  useEffect(() => {
    if (activeState && activeState.status !== 'stopped') {
      localStorage.setItem(ACTIVE_WORKOUT_STORAGE_KEY, JSON.stringify(activeState));
    }
  }, [activeState]);

  const handlePlayPause = () => {
     if (activeState?.status === 'running') {
      setActiveState(prev => prev ? {...prev, status: 'paused', guidance: 'Workout paused. Press play to resume.'} : null);
    } else {
      setActiveState(prev => prev ? {...prev, status: 'running', guidance: "Let's go!"} : null);
      Tone.start();
    }
  };

  const handleStop = () => {
    const finalState = { ...activeState!, status: 'stopped' as const };
    localStorage.setItem(ACTIVE_WORKOUT_STORAGE_KEY, JSON.stringify(finalState));
    localStorage.removeItem(ACTIVE_WORKOUT_STORAGE_KEY);
    router.push(`/summary/${Date.now()}`);
  };

  if (!isReady || !workoutPlan || !activeState || !currentInterval) {
    return <div className="text-center">Loading workout...</div>;
  }

  const progress = (activeState.timeInInterval / currentInterval.duration) * 100;

  return (
    <Card className="w-full max-w-2xl text-center shadow-2xl">
      <CardHeader>
        <CardTitle className="font-headline text-4xl">{workoutPlan.name}</CardTitle>
        <CardDescription>
          Interval {activeState.currentIntervalIndex + 1} of {workoutPlan.intervals.length}: <span className="font-bold text-primary">{currentInterval.name}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="relative">
          <div className="text-8xl font-bold font-mono tracking-tighter">
            {formatTime(currentInterval.duration - activeState.timeInInterval)}
          </div>
          <div className="text-2xl text-muted-foreground">
            Total Time: {formatTime(activeState.totalTime)}
          </div>
        </div>

        <div>
          <Progress value={progress} className="h-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm font-medium text-muted-foreground">TARGET SPEED</p>
                <p className="text-4xl font-bold">{currentInterval.speed.toFixed(1)} <span className="text-xl">mph</span></p>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm font-medium text-muted-foreground flex items-center justify-center gap-1"><Gauge className="h-4 w-4" /> DISTANCE</p>
                <p className="text-4xl font-bold">{activeState.distance.toFixed(2)} <span className="text-xl">mi</span></p>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm font-medium text-muted-foreground flex items-center justify-center gap-1"><Flame className="h-4 w-4" /> CALORIES</p>
                <p className="text-4xl font-bold">{Math.round(activeState.calories)}</p>
            </div>
        </div>
        
        <div className="min-h-[4rem] flex items-center justify-center p-4 bg-secondary rounded-lg">
            <p className="text-lg text-secondary-foreground italic"><Volume2 className="inline-block mr-2 h-5 w-5"/>{activeState.guidance}</p>
        </div>

        <div className="flex justify-center gap-4">
          <Button onClick={handlePlayPause} size="lg" className="w-32 h-16 text-xl">
            {activeState.status === 'running' ? <Pause /> : <Play />}
          </Button>
          <Button onClick={handleStop} variant="destructive" size="lg" className="w-32 h-16 text-xl">
            <Square />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
