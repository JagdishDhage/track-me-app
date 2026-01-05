import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-user-behavior.ts';
import '@/ai/flows/generate-analysis-prompts.ts';
import '@/ai/flows/generate-ai-analysis-prompt.ts';