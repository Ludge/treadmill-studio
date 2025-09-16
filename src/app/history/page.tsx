import { HistoryList } from '@/components/history/HistoryList';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default function HistoryPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div className="text-center md:text-left">
            <h1 className="text-4xl font-bold font-headline">Workout History</h1>
            <p className="mt-2 text-muted-foreground">
            Review your past sessions and track your progress.
            </p>
        </div>
        <Link href="/history/new" passHref>
          <Button size="lg" className="w-full md:w-auto">
            <PlusCircle className="mr-2 h-5 w-5" /> Add Manual Entry
          </Button>
        </Link>
      </div>
      <HistoryList />
    </div>
  );
}
