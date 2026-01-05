import type { Task } from '@/lib/types';
import { format } from 'date-fns';

const now = new Date();
const today = format(now, 'yyyy-MM-dd');

const createTimestamp = (hours: number, minutes: number, seconds: number) => {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes, seconds).getTime();
};

export const MOCK_TASKS: Task[] = [
  {
    id: 'task-1',
    name: 'Morning Routine',
    category: 'Neutral',
    startTime: createTimestamp(7, 0, 0),
    endTime: createTimestamp(7, 45, 0),
    duration: 45 * 60,
    date: today,
  },
  {
    id: 'task-2',
    name: 'Deep Work: Project Alpha',
    category: 'Productive',
    startTime: createTimestamp(8, 0, 0),
    endTime: createTimestamp(10, 30, 0),
    duration: 150 * 60,
    date: today,
  },
  {
    id: 'task-3',
    name: 'Social Media Scrolling',
    category: 'Distraction',
    startTime: createTimestamp(10, 30, 0),
    endTime: createTimestamp(11, 0, 0),
    duration: 30 * 60,
    date: today,
  },
  {
    id: 'task-4',
    name: 'Team Meeting',
    category: 'Productive',
    startTime: createTimestamp(11, 0, 0),
    endTime: createTimestamp(12, 0, 0),
    duration: 60 * 60,
    date: today,
  },
  {
    id: 'task-5',
    name: 'Lunch Break',
    category: 'Neutral',
    startTime: createTimestamp(12, 0, 0),
    endTime: createTimestamp(13, 0, 0),
    duration: 60 * 60,
    date: today,
  },
    {
    id: 'task-6',
    name: 'Answering Emails',
    category: 'Productive',
    startTime: createTimestamp(13, 0, 0),
    endTime: createTimestamp(13, 45, 0),
    duration: 45 * 60,
    date: today,
  },
  {
    id: 'task-7',
    name: 'YouTube Rabbit Hole',
    category: 'Distraction',
    startTime: createTimestamp(13, 45, 0),
    endTime: createTimestamp(14, 15, 0),
    duration: 30 * 60,
    date: today,
  },
    {
    id: 'task-8',
    name: 'Code Review',
    category: 'Productive',
    startTime: createTimestamp(14, 15, 0),
    endTime: createTimestamp(15, 30, 0),
    duration: 75 * 60,
    date: today,
  },
];
