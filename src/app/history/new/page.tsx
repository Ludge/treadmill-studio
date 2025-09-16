import { ManualEntryForm } from '@/components/history/ManualEntryForm';

export default function ManualEntryPage() {
  return (
    <div className="container mx-auto max-w-3xl p-4 md:p-8">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold font-headline">Log a Past Workout</h1>
        <p className="mt-2 text-muted-foreground">
          Manually add a workout session to your history.
        </p>
      </div>
      <ManualEntryForm />
    </div>
  );
}
