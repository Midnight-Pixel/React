import React from 'react';

export function Card({ className = '', children, onClick }: any) {
  return (
    <div 
      className={`rounded-lg border bg-card text-card-foreground shadow-sm ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

export function CardContent({ className = '', children }: any) {
  return (
    <div className={`p-6 pt-0 ${className}`}>
      {children}
    </div>
  );
}