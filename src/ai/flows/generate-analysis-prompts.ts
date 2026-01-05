'use server';

/**
 * @fileOverview Dynamically generates AI prompts for personalized analysis.
 *
 * - generateAnalysisPrompt - Generates tailored AI prompts based on user context, time range, tasks, and metrics.
 * - GenerateAnalysisPromptInput - Input type for generateAnalysisPrompt function.
 * - GenerateAnalysisPromptOutput - Return type for generateAnalysisPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAnalysisPromptInputSchema = z.object({
  context: z.string().describe('User context information.'),
  timeRange: z.string().describe('The time range for analysis (e.g., Today, Last 7 days).'),
  taskSummary: z.string().describe('A summary of tasks performed during the time range.'),
  metrics: z.string().describe('Productivity and focus metrics.'),
});

export type GenerateAnalysisPromptInput = z.infer<
  typeof GenerateAnalysisPromptInputSchema
>;

const GenerateAnalysisPromptOutputSchema = z.object({
  prompt: z.string().describe('The dynamically generated AI prompt.'),
});

export type GenerateAnalysisPromptOutput = z.infer<
  typeof GenerateAnalysisPromptOutputSchema
>;

export async function generateAnalysisPrompt(
  input: GenerateAnalysisPromptInput
): Promise<GenerateAnalysisPromptOutput> {
  return generateAnalysisPromptFlow(input);
}

const promptTemplate = ai.definePrompt({
  name: 'analysisPromptTemplate',
  input: {schema: GenerateAnalysisPromptInputSchema},
  output: {schema: GenerateAnalysisPromptOutputSchema},
  prompt: `You are a brutally honest personal mentor analyzing the user's behavior and productivity.

Context: {{{context}}}
Time Range: {{{timeRange}}}
Task Summary: {{{taskSummary}}}
Metrics: {{{metrics}}}

Analyze the provided information and generate a strict, data-driven analysis, focusing on:
- Time wastage patterns
- Habit loops
- Discipline leaks
- Personality traits inferred from behavior
- Procrastination triggers
- Mental fatigue signs
- Attention span quality
- Lifestyle imbalance

Output a prompt for ChatGPT that will provide:
- Brutally honest feedback
- What the user is doing WRONG
- What the user should STOP immediately
- What habits to BUILD
- What habits to REDUCE
- Daily correction plan
- Weekly discipline challenge
- Productivity score (0-100)
- Focus score
- Self-control score

Ensure the tone is direct, strict, and analytical, with no motivational fluff or sugar-coating.

ChatGPT Prompt:`, // Enforce output is the prompt for ChatGPT
});

const generateAnalysisPromptFlow = ai.defineFlow(
  {
    name: 'generateAnalysisPromptFlow',
    inputSchema: GenerateAnalysisPromptInputSchema,
    outputSchema: GenerateAnalysisPromptOutputSchema,
  },
  async input => {
    const {output} = await promptTemplate(input);
    return {
      prompt: output!.prompt,
    };
  }
);
