import { BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <BrainCircuit className="h-6 w-6" />
      <h1 className="font-headline text-lg font-semibold tracking-tighter">
        Discipline Mirror
      </h1>
    </div>
  );
}
