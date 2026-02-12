import { ReactNode } from 'react';

interface AppShellProps {
  children: ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  className?: string;
}

export default function AppShell({ children, maxWidth = '2xl', className = '' }: AppShellProps) {
  const maxWidthClass = {
    sm: 'max-w-screen-sm',
    md: 'max-w-screen-md',
    lg: 'max-w-screen-lg',
    xl: 'max-w-screen-xl',
    '2xl': 'max-w-screen-2xl',
    full: 'max-w-full',
  }[maxWidth];

  return (
    <div className={`container ${maxWidthClass} mx-auto px-4 py-8 ${className}`}>
      {children}
    </div>
  );
}
