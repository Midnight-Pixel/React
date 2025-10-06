import React from 'react';

export function Dialog({ open, onOpenChange, children }: any) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div 
        className="fixed inset-0 bg-black/50" 
        onClick={() => onOpenChange(false)}
      />
      <div className="relative z-50 w-full max-w-[calc(100%-2rem)]">
        {children}
      </div>
    </div>
  );
}

export function DialogContent({ className = '', children }: any) {
  return (
    <div className={`bg-background p-6 shadow-lg rounded-lg ${className}`}>
      {children}
    </div>
  );
}

export function DialogHeader({ className = '', children }: any) {
  return (
    <div className={`flex flex-col space-y-1.5 text-center sm:text-left ${className}`}>
      {children}
    </div>
  );
}

export function DialogTitle({ className = '', children }: any) {
  return (
    <h2 className={`text-lg font-semibold leading-none tracking-tight ${className}`}>
      {children}
    </h2>
  );
}