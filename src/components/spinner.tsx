import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const spinnerVariants = {
  size: {
    default: 'h-4 w-4',
    small: 'h-2 w-2',
    large: 'h-8 w-8',
  },
};

interface SpinnerProps {
  size?: keyof typeof spinnerVariants.size;
}

export function Spinner({ size = 'default' }: SpinnerProps) {
  return (
    <Loader2 className={cn('animate-spin text-primary', spinnerVariants.size[size])} />
  );
}
