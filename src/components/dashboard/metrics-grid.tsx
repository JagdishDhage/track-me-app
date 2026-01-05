'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Target, Zap, Clock, BarChart3 } from 'lucide-react';
import type { DailySummary } from '@/lib/types';
import { formatDuration } from '@/lib/utils';
import { Skeleton } from '../ui/skeleton';

type MetricCardProps = {
  title: string;
  value: string;
  icon: React.ReactNode;
  color?: string;
};

function MetricCard({ title, value, icon, color }: MetricCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className={color}>{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}

type MetricsGridProps = {
  summary: DailySummary | null;
};

export function MetricsGrid({ summary }: MetricsGridProps) {
    if (!summary) {
        return (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[...Array(6)].map((_, i) => (
                    <Card key={i}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-6 w-6 rounded-full" />
                        </CardHeader>
                        <CardContent>
                            <Skeleton className="h-8 w-32" />
                        </CardContent>
                    </Card>
                ))}
            </div>
        )
    }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <MetricCard
        title="Productive Time"
        value={formatDuration(summary.productiveTime)}
        icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
        color="text-green-500"
      />
      <MetricCard
        title="Distraction Time"
        value={formatDuration(summary.distractionTime)}
        icon={<TrendingDown className="h-4 w-4 text-muted-foreground" />}
        color="text-destructive"
      />
      <MetricCard
        title="Focus Ratio"
        value={`${(summary.focusRatio * 100).toFixed(0)}%`}
        icon={<Target className="h-4 w-4 text-muted-foreground" />}
      />
       <MetricCard
        title="Discipline Score"
        value={`${summary.disciplineScore}`}
        icon={<Zap className="h-4 w-4 text-muted-foreground" />}
      />
       <MetricCard
        title="Total Tasks"
        value={summary.taskCount.toString()}
        icon={<BarChart3 className="h-4 w-4 text-muted-foreground" />}
      />
      <MetricCard
        title="Total Time Tracked"
        value={formatDuration(summary.productiveTime + summary.neutralTime + summary.distractionTime)}
        icon={<Clock className="h-4 w-4 text-muted-foreground" />}
      />
    </div>
  );
}
