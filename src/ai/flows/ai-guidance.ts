'use server';

/**
 * @fileOverview An AI-powered speed guidance system for treadmill workouts.
 *
 * - getSpeedGuidance - A function that generates speed adjustment prompts based on the workout plan.
 * - SpeedGuidanceInput - The input type for the getSpeedGuidance function.
 * - SpeedGuidanceOutput - The return type for the getSpeedGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SpeedGuidanceInputSchema = z.object({
  currentSpeed: z.number().describe('The user\'s current speed on the treadmill.'),
  targetSpeed: z.number().describe('The target speed for the current interval.'),
  intervalName: z.string().describe('The name of the current interval.'),
  timeRemaining: z.number().describe('The time remaining in the current interval, in seconds.'),
  workoutPlan: z.string().describe('The workout plan in JSON format.'),
});
export type SpeedGuidanceInput = z.infer<typeof SpeedGuidanceInputSchema>;

const SpeedGuidanceOutputSchema = z.object({
  guidance: z.string().describe('The AI-generated speed adjustment prompt.'),
});
export type SpeedGuidanceOutput = z.infer<typeof SpeedGuidanceOutputSchema>;

export async function getSpeedGuidance(input: SpeedGuidanceInput): Promise<SpeedGuidanceOutput> {
  return speedGuidanceFlow(input);
}

const speedGuidancePrompt = ai.definePrompt({
  name: 'speedGuidancePrompt',
  input: {schema: SpeedGuidanceInputSchema},
  output: {schema: SpeedGuidanceOutputSchema},
  prompt: `You are a personal running coach providing real-time speed guidance during a treadmill workout.

  The user is currently in the '{{intervalName}}' interval, with {{timeRemaining}} seconds remaining.
  Their current speed is {{currentSpeed}} and their target speed is {{targetSpeed}}.

  Provide a brief, encouraging, and helpful prompt to either maintain their current speed or adjust it to match the target speed. The workout plan they are following is: {{workoutPlan}}.
  Be very brief. If their speed is close to the target speed, encourage them to maintain it. If it is far off, encourage them to adjust. Don't say much. Be appropriate whether their target speed is lower or higher than their current speed.
`,
});

const speedGuidanceFlow = ai.defineFlow(
  {
    name: 'speedGuidanceFlow',
    inputSchema: SpeedGuidanceInputSchema,
    outputSchema: SpeedGuidanceOutputSchema,
  },
  async input => {
    const {output} = await speedGuidancePrompt(input);
    return output!;
  }
);
