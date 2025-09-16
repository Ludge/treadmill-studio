'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent } from '@/components/ui/card';
import { Save } from 'lucide-react';
import { useWorkoutHistory } from '@/lib/hooks/useWorkoutHistory';
import { useToast } from '@/hooks/use-toast';

const manualEntrySchema = z.object({
  planName: z.string().min(1, 'Workout name is required.'),
  date: z.string().refine((d) => !isNaN(Date.parse(d)), 'Invalid date.'),
  totalDuration: z.coerce.number().min(1, 'Duration must be at least 1 minute.'),
  totalDistance: z.coerce.number().min(0, 'Distance cannot be negative.'),
  caloriesBurned: z.coerce.number().min(0, 'Calories cannot be negative.'),
  notes: z.string().optional(),
});

type ManualEntryFormData = z.infer<typeof manualEntrySchema>;

export function ManualEntryForm() {
  const router = useRouter();
  const { addWorkoutToHistory } = useWorkoutHistory();
  const { toast } = useToast();

  const form = useForm<ManualEntryFormData>({
    resolver: zodResolver(manualEntrySchema),
    defaultValues: {
      planName: '',
      date: new Date().toISOString().split('T')[0],
      totalDuration: 30,
      totalDistance: 0,
      caloriesBurned: 0,
      notes: '',
    },
  });

  function onSubmit(data: ManualEntryFormData) {
    addWorkoutToHistory({
      id: Date.now().toString(),
      ...data,
      totalDuration: data.totalDuration * 60, // convert minutes to seconds
    });
    toast({ title: 'Workout Logged', description: 'Your session has been added to your history.' });
    router.push('/history');
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardContent className="p-6 space-y-4">
            <FormField
              control={form.control}
              name="planName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Workout Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Evening Jog" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                control={form.control}
                name="totalDuration"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Duration (minutes)</FormLabel>
                    <FormControl>
                        <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="totalDistance"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Distance (miles)</FormLabel>
                    <FormControl>
                        <Input type="number" step="0.01" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
            
             <FormField
                control={form.control}
                name="caloriesBurned"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Calories Burned (optional)</FormLabel>
                    <FormControl>
                        <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
            
            <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Notes (optional)</FormLabel>
                    <FormControl>
                        <Textarea placeholder="How did it feel? Any personal records?" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" size="lg">
            <Save className="mr-2 h-4 w-4" /> Save to History
          </Button>
        </div>
      </form>
    </Form>
  );
}
