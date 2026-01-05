export type TaskCategory = 'Productive' | 'Neutral' | 'Distraction';

export type Task = {
  id: string;
  name: string;
  startTime: number; // Unix timestamp ms
  endTime: number | null; // Unix timestamp ms
  duration: number; // in seconds
  category: TaskCategory;
  date: string; // YYYY-MM-DD
  resumedCount: number;
};

export type DailySummary = {
    date: string;
    productiveTime: number; // seconds
    neutralTime: number; // seconds
    distractionTime: number; // seconds
    focusRatio: number; // productiveTime / (productiveTime + distractionTime)
    taskCount: number;
    disciplineScore: number; // 0-100
};

export type AnalysisResult = {
  feedback: string;
  makeItObvious: string;
  makeItAttractive: string;
  makeItEasy: string;
  makeItSatisfying: string;
  habitStackSuggestion: string;
  productivityScore: number;
  focusScore: number;
  selfControlScore: number;
};
