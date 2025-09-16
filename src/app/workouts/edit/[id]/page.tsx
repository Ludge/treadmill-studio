'use client';

import { WorkoutForm } from '@/components/workouts/WorkoutForm';
import { useWorkouts } from '@/lib/hooks/useWorkouts';
import { useParams } from 'next/navigation';

export default function EditWorkoutPage() {
  const params = useParams();
  const { id } = params;
  const { getWorkoutById } = useWorkouts();
  
  const workout = getWorkoutById(id as string);

  return (
    <div className="container mx-auto max-w-3xl p-4 md:p-8">
       <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold font-headline">Edit Workout Plan</h1>
        <p className="mt-2 text-muted-foreground">
          Modify your intervals and save your changes.
        </p>
      </div>
      {workout ? (
        <WorkoutForm existingWorkout={workout} />
      ) : (
        <div className="text-center text-muted-foreground">Loading workout...</div>
      )}
    </div>
  );
}
