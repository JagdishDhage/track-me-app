'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Play, Square, Pause, Plus } from 'lucide-react';
import type { Task, TaskCategory } from '@/lib/types';
import { formatDuration } from '@/lib/utils';
import { useEffect, useState } from 'react';

const taskTemplates = [
  'Coding',
  'Study',
  'Scroll',
  'Break',
  'Exercise',
  'Reading',
  'Meeting',
];

const formSchema = z.object({
  name: z.string().min(2, { message: 'Task name must be at least 2 characters.' }),
  category: z.enum(['Productive', 'Neutral', 'Distraction'], {
    required_error: 'Please select a category.',
  }),
});

type CurrentTaskFormProps = {
  activeTask: Task | null;
  elapsedTime: number;
  onStartTask: (values: z.infer<typeof formSchema>) => void;
  onStopTask: () => void;
  onPauseTask: () => void;
  onResumeTask: () => void;
};

export function CurrentTaskForm({
  activeTask,
  elapsedTime,
  onStartTask,
  onStopTask,
  onPauseTask,
  onResumeTask,
}: CurrentTaskFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', category: 'Productive' },
  });

  const isPaused = activeTask?.endTime !== null && activeTask?.id;

  const handleTemplateClick = (template: string, category: TaskCategory) => {
    form.setValue('name', template);
    form.setValue('category', category);
    form.handleSubmit(onStartTask)();
  }

  if (activeTask) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-lg">Active Task</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Task Name</p>
            <p className="text-lg font-semibold">{activeTask.name}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Category</p>
            <p className={`font-semibold text-${activeTask.category}`}>{activeTask.category}</p>
          </div>
          <div className="text-center font-mono text-5xl font-bold tracking-tighter bg-muted rounded-md py-4">
            {formatDuration(elapsedTime)}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {isPaused ? (
              <Button onClick={onResumeTask} size="lg" className="col-span-2">
                <Play className="mr-2" /> Resume
              </Button>
            ) : (
              <Button onClick={onPauseTask} size="lg" variant="secondary">
                <Pause className="mr-2" /> Pause
              </Button>
            )}

            {!isPaused && (
                <Button onClick={onStopTask} size="lg" variant="destructive">
                  <Square className="mr-2" /> End Task
                </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-lg flex items-center gap-2">
            <Plus /> New Task
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onStartTask)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Task Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Deep Work Session" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a task category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Productive">Productive</SelectItem>
                      <SelectItem value="Neutral">Neutral</SelectItem>
                      <SelectItem value="Distraction">Distraction</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="lg" className="w-full">
              <Play className="mr-2" /> Start Task
            </Button>
          </form>
        </Form>
        <div className="mt-6">
            <p className="text-sm font-medium mb-2 text-muted-foreground">Or start a template:</p>
            <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" onClick={() => handleTemplateClick('Coding', 'Productive')}>Coding</Button>
                <Button variant="outline" onClick={() => handleTemplateClick('Study', 'Productive')}>Study</Button>
                <Button variant="outline" onClick={() => handleTemplateClick('Reading', 'Productive')}>Reading</Button>
                <Button variant="outline" onClick={() => handleTemplateClick('Exercise', 'Neutral')}>Exercise</Button>
                <Button variant="outline" onClick={() => handleTemplateClick('Break', 'Neutral')}>Break</Button>
                <Button variant="outline" onClick={() => handleTemplateClick('Scrolling', 'Distraction')}>Scrolling</Button>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
