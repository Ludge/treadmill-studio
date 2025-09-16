import { WorkoutRunner } from '@/components/workouts/WorkoutRunner';

export default function ActiveWorkoutPage({ params }: { params: { planId: string } }) {
  return (
    <div className="container mx-auto flex h-[calc(100vh-4rem)] flex-col items-center justify-center p-4">
      <WorkoutRunner planId={params.planId} />
    </div>
  );
}
