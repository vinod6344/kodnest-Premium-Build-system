import React from 'react';

function ReadinessCircle({ score }) {
  const value = typeof score === 'number' ? score : 0;
  const size = 160;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center">
      <svg
        width={size}
        height={size}
        className="[&>*]:transition-[stroke-dashoffset] [&>*]:duration-500 [&>*]:ease-in-out"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgb(30 64 175)"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          className="opacity-30"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="hsl(245, 58%, 51%)"
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="mt-4 text-center">
        <div className="text-3xl font-semibold text-slate-50">
          {value}/100
        </div>
        <div className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">
          Readiness Score
        </div>
      </div>
    </div>
  );
}

export default ReadinessCircle;

