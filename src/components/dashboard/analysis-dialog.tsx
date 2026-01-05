'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { AnalysisResult } from '@/lib/types';
import { ScoreGauge } from './score-gauge';
import { AlertTriangle, ArrowRight, CheckCircle, XCircle, ArrowDownCircle } from 'lucide-react';

type AnalysisDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  analysis: AnalysisResult | null;
};

const Section = ({ title, children, icon }: { title: string; children: React.ReactNode, icon?: React.ReactNode }) => (
  <div>
    <h3 className="font-headline text-lg font-semibold mb-2 flex items-center gap-2">{icon}{title}</h3>
    <div className="text-sm text-muted-foreground space-y-2 prose prose-sm max-w-none">{children}</div>
  </div>
);

export function AnalysisDialog({ isOpen, onClose, analysis }: AnalysisDialogProps) {
  if (!analysis) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl h-[90vh]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">
            Your Brutally Honest Analysis
          </DialogTitle>
          <DialogDescription>
            This is your data's reflection. No sugar-coating.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-full pr-6 -mr-6">
          <div className="space-y-6 py-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <ScoreGauge label="Productivity" score={analysis.productivityScore} />
              <ScoreGauge label="Focus" score={analysis.focusScore} />
              <ScoreGauge label="Self-Control" score={analysis.selfControlScore} />
            </div>

            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle className="font-headline">Honest Feedback</AlertTitle>
              <AlertDescription>{analysis.feedback}</AlertDescription>
            </Alert>
            
            <div className="grid md:grid-cols-2 gap-6">
                <Section title="What to STOP" icon={<XCircle className="text-destructive"/>}>
                    <p>{analysis.corrections}</p>
                </Section>
                <Section title="What to BUILD" icon={<CheckCircle className="text-chart-2"/>}>
                    <p>{analysis.habitsToBuild}</p>
                </Section>
                 <Section title="What to REDUCE" icon={<ArrowDownCircle className="text-yellow-500"/>}>
                    <p>{analysis.habitsToReduce}</p>
                </Section>
            </div>

            <Section title="Daily Correction Plan">
                <p>{analysis.dailyPlan}</p>
            </Section>

            <Section title="Weekly Discipline Challenge">
                <Alert>
                    <ArrowRight className="h-4 w-4" />
                    <AlertTitle className="font-headline">Your Challenge</AlertTitle>
                    <AlertDescription>{analysis.weeklyChallenge}</AlertDescription>
                </Alert>
            </Section>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
