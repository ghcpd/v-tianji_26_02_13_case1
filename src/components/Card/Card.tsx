import type { HTMLAttributes } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'sm' | 'md';
}

export function Card({ padding = 'md', className = '', children, ...props }: CardProps) {
  const paddingClass =
    padding === 'none' ? '' : padding === 'sm' ? 'p-4' : 'p-6';
  return (
    <div
      className={`rounded-[var(--radius)] bg-[var(--color-surface)] border border-[var(--color-border)] ${paddingClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
