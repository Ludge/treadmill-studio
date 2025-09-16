'use client';

import { useWorkoutHistory } from '@/lib/hooks/useWorkoutHistory';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart, Calendar, Flame, Gauge, Timer, FilePlus } from 'lucide-react';
import Link from 'next/link';

export function HistoryList() {
  const { history } = useWorkoutHistory();

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return `${h > 0 ? `${h}h ` : ''}${m}m`;
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (history.length === 0) {
    return (
      <Card className="mt-4 flex flex-col items-center justify-center p-12 text-center">
        <CardTitle className="font-headline">No workout history found!</CardTitle>
        <CardDescription className="mt-2">
          Complete a workout or add one manually to see it here.
        </CardDescription>
        <Link href="/history/new" passHref>
          <Button className="mt-6">
            <FilePlus className="mr-2 h-4 w-4" /> Add Manual Entry
          </Button>
        </Link>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {history.map((session) => (
        <Card key={session.id}>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">{session.planName}</CardTitle>
            <CardDescription className="flex items-center gap-2">
              <Calendar className="h-4 w-4" /> {formatDate(session.date)}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center md:text-left">
              <div className="flex items-center gap-2">
                <Timer className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="font-bold text-lg">{formatTime(session.totalDuration)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Gauge className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Distance</p>
                  <p className="font-bold text-lg">{session.totalDistance.toFixed(2)} mi</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Flame className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Calories</p>
                  <p className="font-bold text-lg">{Math.round(session.caloriesBurned)}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <BarChart className="h-6 w-6 text-primary" />
                 <div>
                  <p className="text-sm text-muted-foreground">Pace</p>
                  <p className="font-bold text-lg">
                    {session.totalDistance > 0 ? Math.floor((session.totalDuration / 60) / session.totalDistance) : 0}
                    <span className="text-sm text-muted-foreground"> min/mi</span>
                  </p>
                </div>
              </div>
            </div>
            {session.notes && (
                <div className="mt-4 pt-4 border-t">
                    <p className="text-sm font-semibold">Notes:</p>
                    <p className="text-sm text-muted-foreground italic">"{session.notes}"</p>
                </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
