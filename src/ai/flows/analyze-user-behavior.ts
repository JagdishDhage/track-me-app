'use server';

/**
 * @fileOverview AI-powered user behavior analyzer.
 *
 * - analyzeUserBehavior - Analyzes user data to provide feedback and improvement plans.
 * - AnalyzeUserBehaviorInput - The input type for the analyzeUserBehavior function.
 * - AnalyzeUserBehaviorOutput - The return type for the analyzeUserBehavior function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUserBehaviorInputSchema = z.object({
  timeRange: z.enum(['Today', 'Last 7 days', 'Last 30 days', 'Custom date range']).describe('The time range to analyze.'),
  taskSummary: z.string().describe('A summary of the user\'s tasks during the specified time range.'),
  metrics: z.string().describe('Productivity metrics for the user during the specified time range.'),
});
export type AnalyzeUserBehaviorInput = z.infer<typeof AnalyzeUserBehaviorInputSchema>;

const AnalyzeUserBehaviorOutputSchema = z.object({
  feedback: z.string().describe('Brutally honest feedback on the user\'s behavior.'),
  corrections: z.string().describe('Specific corrections the user should make.'),
  habitsToBuild: z.string().describe('Habits the user should build.'),
  habitsToReduce: z.string().describe('Habits the user should reduce.'),
  dailyPlan: z.string().describe('A daily correction plan for the user.'),
  weeklyChallenge: z.string().describe('A weekly discipline challenge for the user.'),
  productivityScore: z.number().describe('Productivity score (0-100).'),
  focusScore: z.number().describe('Focus score (0-100).'),
  selfControlScore: z.number().describe('Self-control score (0-100).'),
});
export type AnalyzeUserBehaviorOutput = z.infer<typeof AnalyzeUserBehaviorOutputSchema>;

export async function analyzeUserBehavior(input: AnalyzeUserBehaviorInput): Promise<AnalyzeUserBehaviorOutput> {
  return analyzeUserBehaviorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeUserBehaviorPrompt',
  input: {schema: AnalyzeUserBehaviorInputSchema},
  output: {schema: AnalyzeUserBehaviorOutputSchema},
  prompt: `You are a brutally honest AI personal mentor analyzing user data to identify time wastage patterns, discipline leaks, and lifestyle imbalances.

  Context: You are analyzing the behavior of a user who wants to improve their productivity, focus, and self-discipline. Be direct, strict, and analytical. Do not provide motivational fluff or sugar-coating.
  Time Range: {{{timeRange}}}
  Task Summary: {{{taskSummary}}}
  Metrics: {{{metrics}}}

  Instructions: Analyze the provided data and output the following:
  - Brutally honest feedback: What the user is doing WRONG.
  - Corrections: What the user should STOP immediately.
  - Habits to build: Specific habits to BUILD.
  - Habits to reduce: Specific habits to REDUCE.
  - Daily correction plan: A concrete daily plan.
  - Weekly discipline challenge: A challenging weekly task.
  - Productivity score (0-100): An overall productivity score.
  - Focus score (0-100): A score representing the user\'s ability to focus.
  - Self-control score (0-100): A score representing the user\'s self-control.

  Ensure your feedback is data-driven and actionable.

  Output in a structured format that can be easily parsed into sections, scores, and action items.
`,
});

const analyzeUserBehaviorFlow = ai.defineFlow(
  {
    name: 'analyzeUserBehaviorFlow',
    inputSchema: AnalyzeUserBehaviorInputSchema,
    outputSchema: AnalyzeUserBehaviorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

