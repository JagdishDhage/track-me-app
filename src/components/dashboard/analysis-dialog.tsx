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
import { Eye, Heart, Zap, Award, Layers, Info } from 'lucide-react';

type AnalysisDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  analysis: AnalysisResult | null;
};

const Section = ({ title, children, icon }: { title: string; children: React.ReactNode, icon?: React.ReactNode }) => (
  <div>
    <h3 className="font-headline text-lg font-semibold mb-2 flex items-center gap-2">{icon}{title}</h3>
    <div className="text-sm text-muted-foreground space-y-2 prose prose-sm dark:prose-invert max-w-none">{children}</div>
  </div>
);

export function AnalysisDialog({ isOpen, onClose, analysis }: AnalysisDialogProps) {
  if (!analysis) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl h-[90vh]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">
            Your Atomic Habits Analysis
          </DialogTitle>
          <DialogDescription>
            A reflection of your day through the Four Laws of Behavior Change.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-full pr-6 -mr-6">
          <div className="space-y-6 py-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <ScoreGauge label="Productivity" score={analysis.productivityScore} />
              <ScoreGauge label="Focus" score={analysis.focusScore} />
              <ScoreGauge label="Self-Control" score={analysis.selfControlScore} />
            </div>

            <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle className="font-headline">Honest Feedback</AlertTitle>
              <AlertDescription>{analysis.feedback}</AlertDescription>
            </Alert>
            
            <div className="grid md:grid-cols-2 gap-6">
                <Section title="1. Make It Obvious" icon={<Eye className="text-blue-500"/>}>
                    <p>{analysis.makeItObvious}</p>
                </Section>
                <Section title="2. Make It Attractive" icon={<Heart className="text-pink-500"/>}>
                    <p>{analysis.makeItAttractive}</p>
                </Section>
                 <Section title="3. Make It Easy" icon={<Zap className="text-green-500"/>}>
                    <p>{analysis.makeItEasy}</p>
                </Section>
                 <Section title="4. Make It Satisfying" icon={<Award className="text-yellow-500"/>}>
                    <p>{analysis.makeItSatisfying}</p>
                </Section>
            </div>

            <Section title="Habit Stack Suggestion">
                <Alert>
                    <Layers className="h-4 w-4" />
                    <AlertTitle className="font-headline">Try This Stack</AlertTitle>
                    <AlertDescription>{analysis.habitStackSuggestion}</AlertDescription>
                </Alert>
            </Section>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
