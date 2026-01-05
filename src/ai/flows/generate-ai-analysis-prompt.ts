'use server';

/**
 * @fileOverview Dynamically generates AI prompts for personalized analysis based on user data.
 *
 * - generateAiAnalysisPrompt - Generates tailored AI prompts based on user context, time range, tasks, and metrics.
 * - GenerateAiAnalysisPromptInput - Input type for generateAiAnalysisPrompt function.
 * - GenerateAiAnalysisPromptOutput - Return type for generateAiAnalysisPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAiAnalysisPromptInputSchema = z.object({
  context: z.string().describe('User context information.'),
  timeRange: z.enum(['Today', 'Last 7 days', 'Last 30 days', 'Custom date range']).describe('The time range for analysis.'),
  taskSummary: z.string().describe('A summary of tasks performed during the time range.'),
  metrics: z.string().describe('Productivity and focus metrics.'),
});

export type GenerateAiAnalysisPromptInput = z.infer<
  typeof GenerateAiAnalysisPromptInputSchema
>;

const GenerateAiAnalysisPromptOutputSchema = z.object({
  prompt: z.string().describe('The dynamically generated AI prompt.'),
});

export type GenerateAiAnalysisPromptOutput = z.infer<
  typeof GenerateAiAnalysisPromptOutputSchema
>;

export async function generateAiAnalysisPrompt(
  input: GenerateAiAnalysisPromptInput
): Promise<GenerateAiAnalysisPromptOutput> {
  return generateAiAnalysisPromptFlow(input);
}

const promptTemplate = ai.definePrompt({
  name: 'aiAnalysisPromptTemplate',
  input: {schema: GenerateAiAnalysisPromptInputSchema},
  output: {schema: GenerateAiAnalysisPromptOutputSchema},
  prompt: `You are a brutally honest personal mentor analyzing the user's behavior and productivity.\n\nContext: {{{context}}}\nTime Range: {{{timeRange}}}\nTask Summary: {{{taskSummary}}}\nMetrics: {{{metrics}}}\n\nAnalyze the provided information and generate a strict, data-driven analysis, focusing on:\n- Time wastage patterns\n- Habit loops\n- Discipline leaks\n- Personality traits inferred from behavior\n- Procrastination triggers\n- Mental fatigue signs\n- Attention span quality\n- Lifestyle imbalance\n\nOutput a prompt for the personal life, screen-time, behavior, and discipline analyzer that will provide:\n- Brutally honest feedback\n- What the user is doing WRONG\n- What the user should STOP immediately\n- What habits to BUILD\n- What habits to REDUCE\n- Daily correction plan\n- Weekly discipline challenge\n- Productivity score (0-100)\n- Focus score\n- Self-control score\n\nEnsure the tone is direct, strict, and analytical, with no motivational fluff or sugar-coating.\n\nChatGPT Prompt: `,
});

const generateAiAnalysisPromptFlow = ai.defineFlow(
  {
    name: 'generateAiAnalysisPromptFlow',
    inputSchema: GenerateAiAnalysisPromptInputSchema,
    outputSchema: GenerateAiAnalysisPromptOutputSchema,
  },
  async input => {
    const {output} = await promptTemplate(input);
    return {
      prompt: output!.prompt,
    };
  }
);
