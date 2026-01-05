'use client';

import { useState, useEffect, useMemo } from 'react';
import type { Task, DailySummary, AnalysisResult } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { getAnalysis } from '@/app/actions';
import { DashboardHeader } from '@/components/dashboard/header';
import { MetricsGrid } from '@/components/dashboard/metrics-grid';
import { DailyTimeline } from '@/components/dashboard/daily-timeline';
import { CurrentTaskForm } from '@/components/dashboard/current-task-form';
import { AnalysisDialog } from '@/components/dashboard/analysis-dialog';
import { EditTaskDialog } from '@/components/dashboard/edit-task-dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalysisOpen, setAnalysisOpen] = useState(false);
  const [isAnalyzing, setAnalyzing] = useState(false);
  const [distractionWarningShown, setDistractionWarningShown] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedTasks = localStorage.getItem('discipline-mirror-tasks');
      const storedActiveTask = localStorage.getItem('discipline-mirror-active-task');
      
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      }
      
      if (storedActiveTask) {
        const task = JSON.parse(storedActiveTask);
        setActiveTask(task);
        if (task && task.endTime === null) {
          setElapsedTime(Math.floor((Date.now() - task.startTime) / 1000));
        }
      }
    } catch (error) {
      console.error("Failed to load state from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('discipline-mirror-tasks', JSON.stringify(tasks));
    } catch (error) {
      console.error("Failed to save tasks to localStorage", error);
    }
  }, [tasks]);

  useEffect(() => {
    try {
      if (activeTask) {
        localStorage.setItem('discipline-mirror-active-task', JSON.stringify(activeTask));
      } else {
        localStorage.removeItem('discipline-mirror-active-task');
      }
    } catch (error) {
      console.error("Failed to save active task to localStorage", error);
    }
  }, [activeTask]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (activeTask && activeTask.endTime === null) {
      interval = setInterval(() => {
        const currentElapsedTime = Math.floor((Date.now() - activeTask.startTime) / 1000);
        setElapsedTime(currentElapsedTime);

        if (
          activeTask.category === 'Distraction' &&
          currentElapsedTime > 15 * 60 && // 15 minutes
          !distractionWarningShown
        ) {
          toast({
            title: 'Discipline Leak Detected',
            description: `You've spent over 15 minutes on "${activeTask.name}". Re-evaluate your focus.`,
            variant: 'destructive',
          });
          setDistractionWarningShown(true);
        }
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [activeTask, toast, distractionWarningShown]);

  const summary: DailySummary | null = useMemo(() => {
    if (tasks.length === 0) return null;

    const productiveTime = tasks
      .filter((t) => t.category === 'Productive')
      .reduce((sum, t) => sum + t.duration, 0);
    const neutralTime = tasks
      .filter((t) => t.category === 'Neutral')
      .reduce((sum, t) => sum + t.duration, 0);
    const distractionTime = tasks
      .filter((t) => t.category === 'Distraction')
      .reduce((sum, t) => sum + t.duration, 0);
    
    const totalTime = productiveTime + distractionTime;
    const focusRatio = totalTime > 0 ? productiveTime / totalTime : 0;
    const disciplineScore = Math.max(0, Math.round(focusRatio * 100 - (distractionTime / 3600) * 10));

    return {
      date: new Date().toISOString().split('T')[0],
      productiveTime,
      neutralTime,
      distractionTime,
      focusRatio,
      taskCount: tasks.length,
      disciplineScore,
    };
  }, [tasks]);

  const handleStartTask = (values: { name: string; category: any }) => {
    const now = Date.now();
    if (activeTask) {
        const duration = Math.floor((now - activeTask.startTime) / 1000);
        const completedTask: Task = {
            ...activeTask,
            endTime: now,
            duration: duration,
        };
        setTasks(prev => [completedTask, ...prev]);
    }
    const newTask: Task = {
      id: `task-${now}`,
      name: values.name,
      category: values.category,
      startTime: now,
      endTime: null,
      duration: 0,
      date: new Date().toISOString().split('T')[0],
      resumedCount: 0,
    };
    setActiveTask(newTask);
    setElapsedTime(0);
    setDistractionWarningShown(false);
  };

  const stopTask = (isPause = false) => {
    if (!activeTask) return;
    
    const endTime = Date.now();
    const duration = Math.floor((endTime - activeTask.startTime) / 1000);

    const completedTask: Task = {
        ...activeTask,
        endTime: isPause ? endTime : endTime,
        duration: duration
    };

    if(!isPause){
      setTasks(prev => [completedTask, ...prev]);
      setActiveTask(null);
      setElapsedTime(0);
    } else {
      setActiveTask(completedTask);
    }
  }

  const handleStopTask = () => stopTask(false);
  const handlePauseTask = () => stopTask(true);
  
  const handleResumeTask = () => {
    if(!activeTask || activeTask.endTime === null) return;

    const timePaused = Date.now() - activeTask.endTime;
    const newStartTime = activeTask.startTime + timePaused;

    const resumedTask: Task = {
      ...activeTask,
      startTime: newStartTime,
      endTime: null,
      resumedCount: (activeTask.resumedCount || 0) + 1,
    };
    setActiveTask(resumedTask);
  }

  const handleAnalyze = async () => {
    if (!summary) {
        toast({ title: 'Not enough data to analyze.', description: "Start tracking your tasks to get an analysis.", variant: 'destructive' });
        return;
    }
    setAnalyzing(true);
    const result = await getAnalysis(tasks, summary);
    setAnalyzing(false);

    if (result.success && result.data) {
      setAnalysisResult(result.data);
      setAnalysisOpen(true);
    } else {
      toast({
        title: 'Analysis Failed',
        description: result.error,
        variant: 'destructive',
      });
    }
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    setEditingTask(null);
    toast({ title: "Task updated successfully!" });
  };

  const handleDeleteTask = () => {
    if (!deletingTaskId) return;
    setTasks(prev => prev.filter(t => t.id !== deletingTaskId));
    setDeletingTaskId(null);
    toast({ title: "Task deleted successfully." });
  };

  return (
    <main className="flex-1 p-4 sm:p-6">
      <div className="space-y-6">
        <DashboardHeader onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <MetricsGrid summary={summary} />
            <DailyTimeline 
              tasks={tasks} 
              onEditTask={(task) => setEditingTask(task)}
              onDeleteTask={(taskId) => setDeletingTaskId(taskId)}
            />
          </div>
          <div className="lg:col-span-1">
            <CurrentTaskForm 
                activeTask={activeTask}
                elapsedTime={elapsedTime}
                onStartTask={handleStartTask}
                onStopTask={handleStopTask}
                onPauseTask={handlePauseTask}
                onResumeTask={handleResumeTask}
            />
          </div>
        </div>
      </div>
      <AnalysisDialog
        isOpen={isAnalysisOpen}
        onClose={() => setAnalysisOpen(false)}
        analysis={analysisResult}
      />
       <EditTaskDialog
        isOpen={!!editingTask}
        onClose={() => setEditingTask(null)}
        task={editingTask}
        onUpdateTask={handleUpdateTask}
      />
      <AlertDialog open={!!deletingTaskId} onOpenChange={() => setDeletingTaskId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the task from your timeline.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeletingTaskId(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteTask}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
