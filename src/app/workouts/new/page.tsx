import { WorkoutForm } from '@/components/workouts/WorkoutForm';

export default function NewWorkoutPage() {
  return (
    <div className="container mx-auto max-w-3xl p-4 md:p-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold font-headline">Create New Workout Plan</h1>
        <p className="mt-2 text-muted-foreground">
          Design your custom treadmill workout by adding intervals.
        </p>
      </div>
      <WorkoutForm />
    </div>
  );
}
