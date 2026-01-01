import { Stethoscope } from 'lucide-react';
import type { FC } from 'react';
import Link from 'next/link';

export const Logo: FC = () => {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Health Report Analyzer Home">
      <div className="rounded-lg bg-primary p-2">
        <Stethoscope className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className="hidden text-lg font-bold font-headline md:inline-block">
        Health Report Analyzer
      </span>
    </Link>
  );
};
