'use client';

import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Save, Trash2, Pencil, Check } from 'lucide-react';
import type { WorkoutPlan, Interval } from '@/lib/types';
import { useWorkouts } from '@/lib/hooks/useWorkouts';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

const intervalSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Interval name is required.'),
  duration: z.coerce.number().min(1, 'Duration must be at least 1 second.'),
  speed: z.coerce.number().min(0, 'Speed cannot be negative.'),
});

const workoutFormSchema = z.object({
  name: z.string().min(1, 'Workout name is required.'),
  intervals: z.array(intervalSchema).min(1, 'At least one interval is required.'),
});

type WorkoutFormData = z.infer<typeof workoutFormSchema>;

interface WorkoutFormProps {
  existingWorkout?: WorkoutPlan;
}

export function WorkoutForm({ existingWorkout }: WorkoutFormProps) {
  const router = useRouter();
  const { addWorkout, updateWorkout } = useWorkouts();
  const { toast } = useToast();
  const [editingIntervalId, setEditingIntervalId] = useState<string | null>(null);

  const form = useForm<WorkoutFormData>({
    resolver: zodResolver(workoutFormSchema),
    defaultValues: {
      name: existingWorkout?.name || '',
      intervals: existingWorkout?.intervals || [{ id: Date.now().toString(), name: 'Warm-up', duration: 300, speed: 3 }],
    },
  });

  const { fields, append, remove, update } = useFieldArray({
    control: form.control,
    name: 'intervals',
  });

  function onSubmit(data: WorkoutFormData) {
    if (existingWorkout) {
      updateWorkout({ ...data, id: existingWorkout.id });
      toast({ title: 'Workout Updated', description: `"${data.name}" has been saved.` });
    } else {
      addWorkout({ ...data, id: Date.now().toString() });
      toast({ title: 'Workout Created', description: `"${data.name}" has been added to your plans.` });
    }
    router.push('/');
  }

  const handleAddNewInterval = () => {
    const newInterval = {
      id: Date.now().toString(),
      name: 'New Interval',
      duration: 60,
      speed: 5.0,
    };
    append(newInterval);
    setEditingIntervalId(newInterval.id);
  };
  
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Workout Details</CardTitle>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Workout Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Morning Run" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Intervals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {fields.map((field, index) => (
              <div key={field.id} className="p-4 border rounded-lg space-y-4">
                 {editingIntervalId === field.id ? (
                    <>
                      <FormField
                          control={form.control}
                          name={`intervals.${index}.name`}
                          render={({ field: nameField }) => (
                            <FormItem>
                              <FormLabel>Interval Name</FormLabel>
                              <FormControl><Input {...nameField} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name={`intervals.${index}.duration`}
                          render={({ field: durationField }) => (
                             <FormItem>
                              <FormLabel>Duration (seconds)</FormLabel>
                              <FormControl><Input type="number" {...durationField} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name={`intervals.${index}.speed`}
                          render={({ field: speedField }) => (
                            <FormItem>
                              <FormLabel>Speed (mph)</FormLabel>
                              <FormControl><Input type="number" step="0.1" {...speedField} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button type="button" size="icon" variant="ghost" onClick={() => setEditingIntervalId(null)}><Check className="h-4 w-4" /></Button>
                        <Button type="button" size="icon" variant="destructive" onClick={() => remove(index)}><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </>
                 ) : (
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-semibold">{form.getValues(`intervals.${index}.name`)}</p>
                            <p className="text-sm text-muted-foreground">
                                {formatDuration(form.getValues(`intervals.${index}.duration`))} at {form.getValues(`intervals.${index}.speed`)} mph
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <Button type="button" size="icon" variant="ghost" onClick={() => setEditingIntervalId(field.id)}><Pencil className="h-4 w-4"/></Button>
                            <Button type="button" size="icon" variant="destructive" onClick={() => remove(index)}><Trash2 className="h-4 w-4" /></Button>
                        </div>
                    </div>
                 )}
              </div>
            ))}
             <FormMessage>{form.formState.errors.intervals?.message}</FormMessage>
            <Button type="button" variant="outline" onClick={handleAddNewInterval} className="w-full">
              <Plus className="mr-2 h-4 w-4" /> Add Interval
            </Button>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" size="lg">
            <Save className="mr-2 h-4 w-4" /> {existingWorkout ? 'Save Changes' : 'Save Workout'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
