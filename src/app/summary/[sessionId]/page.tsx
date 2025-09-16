import { WorkoutSummary } from '@/components/workouts/WorkoutSummary';

export default function SummaryPage({ params }: { params: { sessionId: string } }) {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center p-4">
      <WorkoutSummary sessionId={params.sessionId} />
    </div>
  );
}
