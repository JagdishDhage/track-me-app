'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import React from 'react';

type ScoreGaugeProps = {
  score: number;
  label: string;
};

export function ScoreGauge({ score, label }: ScoreGaugeProps) {
  const getScoreColor = (value: number) => {
    if (value >= 80) return 'stroke-green-500';
    if (value >= 50) return 'stroke-yellow-500';
    return 'stroke-red-500';
  };

  const circumference = 2 * Math.PI * 40; // 2 * pi * r
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <Card className="flex flex-col items-center justify-center p-4">
      <div className="relative h-32 w-32">
        <svg className="h-full w-full" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            strokeWidth="10"
            className="stroke-muted"
            fill="transparent"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            strokeWidth="10"
            className={cn('transition-all duration-1000 ease-out', getScoreColor(score))}
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 50 50)"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold font-mono">{score}</span>
        </div>
      </div>
      <p className="mt-2 text-sm font-medium text-muted-foreground">{label}</p>
    </Card>
  );
}
