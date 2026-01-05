'use client';

import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn, formatDuration } from '@/lib/utils';
import type { Task } from '@/lib/types';
import { format } from 'date-fns';
import { Check, Clock, Coffee, Sparkles, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';


type TaskItemProps = {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
};

const categoryIcons = {
  Productive: <Sparkles className="h-4 w-4" />,
  Neutral: <Coffee className="h-4 w-4" />,
  Distraction: <Clock className="h-4 w-4" />,
};

function TaskItem({ task, onEdit, onDelete }: TaskItemProps) {
  const categoryClass = `category-${task.category}`;
  
  return (
    <div className={cn("flex items-start gap-4 rounded-lg border p-3 text-sm group", categoryClass)}>
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-background">
        {categoryIcons[task.category]}
      </div>
      <div className="flex-1">
        <div className="flex justify-between">
          <p className="font-semibold">{task.name}</p>
          <p className="font-mono text-xs text-muted-foreground">{formatDuration(task.duration)}</p>
        </div>
        <div className="text-xs text-muted-foreground">
          {format(new Date(task.startTime), 'p')} - {task.endTime ? format(new Date(task.endTime), 'p') : 'Ongoing'}
        </div>
      </div>
       <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={onEdit}>
            <Pencil className="mr-2 h-4 w-4" />
            <span>Edit</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onDelete} className="text-destructive">
            <Trash2 className="mr-2 h-4 w-4" />
            <span>Delete</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function GapItem({ duration }: { duration: number }) {
  return (
    <div className="flex items-center gap-4 py-1">
       <div className="flex h-8 w-8 items-center justify-center">
        <MoreHorizontal className="h-5 w-5 text-muted-foreground" />
      </div>
      <div className="flex-1 border-t border-dashed pt-2">
        <p className="text-xs font-medium text-muted-foreground">
          Unaccounted time: {formatDuration(duration)}
        </p>
      </div>
    </div>
  );
}

type DailyTimelineProps = {
    tasks: Task[];
    onEditTask: (task: Task) => void;
    onDeleteTask: (taskId: string) => void;
}

export function DailyTimeline({ tasks, onEditTask, onDeleteTask }: DailyTimelineProps) {
  const chronologicalTasks = useMemo(() => [...tasks].reverse(), [tasks]);

    if (!tasks.length) {
        return (
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Today's Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                     <div className="text-center py-10 text-muted-foreground">
                        <Check className="mx-auto h-12 w-12" />
                        <h3 className="mt-2 text-sm font-medium">No tasks yet</h3>
                        <p className="mt-1 text-sm">Start a new task to begin your timeline.</p>
                    </div>
                </CardContent>
            </Card>
        )
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Today's Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-2">
            {chronologicalTasks.map((task, index) => {
              const prevTask = chronologicalTasks[index - 1];
              const gap = prevTask && prevTask.endTime ? (task.startTime - prevTask.endTime) / 1000 : 0;
              
              return (
                <React.Fragment key={task.id}>
                  {gap > 60 && <GapItem duration={gap} />}
                  <TaskItem 
                    task={task} 
                    onEdit={() => onEditTask(task)}
                    onDelete={() => onDeleteTask(task.id)}
                  />
                </React.Fragment>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
