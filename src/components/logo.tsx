import type { FC } from 'react';
import Link from 'next/link';

export const Logo: FC = () => {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="MedSimplify Home">
      <div className="flex flex-col">
        <span className="font-headline text-xl font-bold leading-none tracking-tight">
          <span className="text-primary">Med</span>
          <span className="text-accent">Simplify</span>
        </span>
        <span className="hidden text-xs text-muted-foreground md:inline-block">
          Understand Your Health, Simplified by AI
        </span>
      </div>
    </Link>
  );
};
