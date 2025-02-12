'use client';
import { cn } from '@/lib/utils';
import React from 'react';

interface SpinnerProps {
  size?: number; // Optional size prop to customize the size of the spinner
  color?: string; // Optional color prop to customize the spinner color (from Tailwind palette)
  className?: string;
}

const Spinner: React.FC<SpinnerProps> = ({ size = 40, color = 'blue-500', className = '' }) => {
  return (
    <div
      className={cn(`border-t-4 border-solid border-white rounded-full animate-spin`, className)}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderTopColor: `#${color}`, // Dynamically setting color for the top border
        borderWidth: `${size / 8}px`, // Custom border thickness
      }}
    ></div>
  );
};

export default Spinner;
