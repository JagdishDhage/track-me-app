'use client';

import { BrainCircuit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

type HeaderProps = {
  onAnalyze: () => void;
  isAnalyzing: boolean;
};

export function DashboardHeader({ onAnalyze, isAnalyzing }: HeaderProps) {
  return (
    <div className="flex flex-col items-start justify-between gap-4 border-b pb-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Daily Report
        </h1>
        <p className="text-muted-foreground">
          A brutally honest mirror of your day.
        </p>
      </div>
      <div className="flex items-center gap-4">
        <TooltipProvider>
        <Tabs defaultValue="today" className="hidden sm:block">
          <TabsList>
            <TabsTrigger value="today">Today</TabsTrigger>
            <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="7days" disabled>Last 7 Days</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>Historical analysis is coming soon!</p>
              </TooltipContent>
            </Tooltip>
             <Tooltip>
              <TooltipTrigger asChild>
                <TabsTrigger value="30days" disabled>Last 30 Days</TabsTrigger>
              </TooltipTrigger>
              <TooltipContent>
                <p>Historical analysis is coming soon!</p>
              </TooltipContent>
            </Tooltip>
          </TabsList>
        </Tabs>
        </TooltipProvider>
        <Button onClick={onAnalyze} disabled={isAnalyzing}>
          <BrainCircuit className="mr-2 h-4 w-4" />
          {isAnalyzing ? 'Analyzing...' : 'Analyze My Day'}
        </Button>
      </div>
    </div>
  );
}
