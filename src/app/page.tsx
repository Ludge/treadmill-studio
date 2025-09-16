'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useWorkouts } from '@/lib/hooks/useWorkouts';
import { ArrowRight, History, PlusCircle, Rocket } from 'lucide-react';

export default function Home() {
  const { workouts } = useWorkouts();

  const quickStartWorkout = workouts.find(w => w.name === 'Quick Start') || workouts[0];

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold font-headline tracking-tight lg:text-5xl">
          Welcome to TreadSmart
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Your intelligent treadmill workout companion.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {quickStartWorkout ? (
          <Link href={`/active-workout/${quickStartWorkout.id}`} passHref>
            <Button size="lg" className="w-full h-16 text-lg">
              <Rocket className="mr-2 h-6 w-6" /> Quick Start
            </Button>
          </Link>
        ) : (
          <Link href="/workouts/new" passHref>
            <Button size="lg" className="w-full h-16 text-lg">
               <Rocket className="mr-2 h-6 w-6" /> Start First Workout
            </Button>
          </Link>
        )}
        <Link href="/workouts/new" passHref>
          <Button size="lg" variant="secondary" className="w-full h-16 text-lg">
            <PlusCircle className="mr-2 h-6 w-6" /> Create Plan
          </Button>
        </Link>
        <Link href="/history" passHref>
          <Button size="lg" variant="secondary" className="w-full h-16 text-lg">
            <History className="mr-2 h-6 w-6" /> View History
          </Button>
        </Link>
      </div>

      <div className="mt-12">
        <h2 className="text-3xl font-bold font-headline">Your Workout Plans</h2>
        {workouts.length > 0 ? (
          <div className="mt-4 grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {workouts.map((workout) => (
              <Card key={workout.id} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="font-headline">{workout.name}</CardTitle>
                  <CardDescription>
                    {workout.intervals.length} intervals
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="text-sm text-muted-foreground">
                    Total Duration: {Math.ceil(workout.intervals.reduce((acc, i) => acc + i.duration, 0) / 60)} mins
                  </div>
                </CardContent>
                <div className="p-6 pt-0">
                  <Link href={`/active-workout/${workout.id}`} passHref>
                    <Button className="w-full">
                      Start Workout <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="mt-4 flex flex-col items-center justify-center p-12 text-center">
            <CardTitle className="font-headline">No workout plans yet!</CardTitle>
            <CardDescription className="mt-2">
              Create your first workout plan to get started.
            </CardDescription>
            <Link href="/workouts/new" passHref>
              <Button className="mt-6">
                <PlusCircle className="mr-2 h-4 w-4" /> Create New Workout
              </Button>
            </Link>
          </Card>
        )}
      </div>
    </div>
  );
}
