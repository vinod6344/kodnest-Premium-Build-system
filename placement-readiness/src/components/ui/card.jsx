import React from 'react';

export function Card({ className = '', ...props }) {
  return (
    <div
      className={
        'rounded-xl border border-slate-800 bg-slate-950/60 ' +
        'shadow-sm ' +
        className
      }
      {...props}
    />
  );
}

export function CardHeader({ className = '', ...props }) {
  return (
    <div className={'flex flex-col space-y-1.5 p-4 ' + className} {...props} />
  );
}

export function CardTitle({ className = '', ...props }) {
  return (
    <h3
      className={
        'text-sm font-semibold leading-none tracking-tight text-slate-50 ' +
        className
      }
      {...props}
    />
  );
}

export function CardContent({ className = '', ...props }) {
  return <div className={'p-4 pt-0 ' + className} {...props} />;
}

