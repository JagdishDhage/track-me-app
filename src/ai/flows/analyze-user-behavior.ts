'use server';

/**
 * @fileOverview AI-powered user behavior analyzer based on "Atomic Habits".
 *
 * - analyzeUserBehavior - Analyzes user data to provide feedback and improvement plans based on Atomic Habits.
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
  feedback: z.string().describe('General feedback based on the user\'s day, framed through the lens of Atomic Habits.'),
  makeItObvious: z.string().describe('Suggestions on how to make good habits more obvious and bad habits invisible.'),
  makeItAttractive: z.string().describe('Suggestions on how to make good habits more attractive and bad habits unattractive.'),
  makeItEasy: z.string().describe('Suggestions on how to make good habits easier and bad habits harder.'),
  makeItSatisfying: z.string().describe('Suggestions on how to make good habits more satisfying and bad habits unsatisfying.'),
  habitStackSuggestion: z.string().describe('A specific habit stack suggestion based on current behaviors.'),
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
  prompt: `You are an AI coach specializing in James Clear's "Atomic Habits". Analyze the user's data through the lens of the Four Laws of Behavior Change.

  Context: You are analyzing the behavior of a user who wants to build better habits. Your feedback must be direct, actionable, and rooted in the principles of Atomic Habits.
  Time Range: {{{timeRange}}}
  Task Summary: {{{taskSummary}}}
  Metrics: {{{metrics}}}

  Instructions: Analyze the provided data and output the following, framed by the principles of Atomic Habits:
  - General Feedback: A brief overview of the user's day from a habit-building perspective.
  - Make it Obvious: How can the user re-design their environment to make good habits the default? What cues for bad habits can be removed?
  - Make it Attractive: How can the user join a culture where their desired behavior is the normal behavior? How can they bundle temptations?
  - Make it Easy: How can the user apply the Two-Minute Rule? How can they automate habits or use commitment devices to reduce friction for good habits and increase it for bad ones?
  - Make it Satisfying: How can the user get immediate satisfaction from good habits? How can a bad habit be made immediately unsatisfying?
  - Habit Stack Suggestion: Provide a specific "After [CURRENT HABIT], I will [NEW HABIT]" suggestion based on their logged tasks.
  - Productivity score (0-100): An overall productivity score.
  - Focus score (0-100): A score representing the user's ability to focus.
  - Self-control score (0-100): A score representing the user's self-control.

  Ensure your feedback is data-driven, practical, and directly references concepts from Atomic Habits.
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
