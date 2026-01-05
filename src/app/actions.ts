'use server';

import { analyzeUserBehavior } from '@/ai/flows/analyze-user-behavior';
import type { Task, DailySummary } from '@/lib/types';
import { formatDuration } from '@/lib/utils';

export async function getAnalysis(tasks: Task[], summary: DailySummary) {
  const taskSummary = tasks
    .map(
      (t) =>
        `${t.name} (${t.category}): ${Math.round(t.duration / 60)} min`
    )
    .join('\n');
    
  const metrics = `
    Productive Time: ${formatDuration(summary.productiveTime)}
    Neutral Time: ${formatDuration(summary.neutralTime)}
    Distraction Time: ${formatDuration(summary.distractionTime)}
    Focus Ratio: ${summary.focusRatio.toFixed(2)}
    Discipline Score: ${summary.disciplineScore}/100
  `;

  try {
    const analysis = await analyzeUserBehavior({
      timeRange: 'Today',
      taskSummary,
      metrics,
    });
    return { success: true, data: analysis };
  } catch (error) {
    console.error('AI Analysis failed:', error);
    return { success: false, error: 'Failed to get analysis. Please check server logs.' };
  }
}
