import { cn } from '@/lib/utils';
import React from 'react';

export const OutlinedListItem = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        'relative pl-4 before:absolute before:left-0 before:top-2.5 before:-translate-y-1/2 before:w-1 before:h-1 before:border before:border-black before:bg-white before:rounded-full',
        className
      )}
    >
      {children}
    </div>
  );
};
