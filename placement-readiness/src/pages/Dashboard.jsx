import React from 'react';
import { ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card.jsx';

const radarData = [
  { skill: 'DSA', value: 75 },
  { skill: 'System Design', value: 60 },
  { skill: 'Communication', value: 80 },
  { skill: 'Resume', value: 85 },
  { skill: 'Aptitude', value: 70 }
];

const readinessScore = 72;

function ProgressCircle() {
  const size = 160;
  const strokeWidth = 10;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (readinessScore / 100) * circumference;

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
          stroke="rgb(30 64 175)" /* indigo-700 track */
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
        <div className="text-3xl font-semibold text-slate-50">{readinessScore}/100</div>
        <div className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">
          Readiness Score
        </div>
      </div>
    </div>
  );
}

function ProgressBar({ value, max }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
      <div
        className="h-full rounded-full bg-primary transition-[width] duration-300 ease-in-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

function DayDots() {
  // Mock: activity on Mon, Tue, Thu, Sat
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const active = [0, 1, 3, 5]; // indices with activity
  return (
    <div className="flex gap-2 mt-3">
      {days.map((d, idx) => {
        const isActive = active.includes(idx);
        return (
          <div
            key={d + idx}
            className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-medium ${
              isActive
                ? 'bg-primary text-white'
                : 'border border-slate-700 text-slate-400'
            }`}
          >
            {d}
          </div>
        );
      })}
    </div>
  );
}

function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-baseline justify-between">
        <h2 className="text-xl font-semibold text-slate-50">Overall Dashboard</h2>
        <p className="text-xs text-slate-400">
          Snapshot of your readiness, goals, and upcoming assessments.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Overall Readiness */}
        <Card>
          <CardHeader>
            <CardTitle>Overall Readiness</CardTitle>
          </CardHeader>
          <CardContent>
            <ProgressCircle />
          </CardContent>
        </Card>

        {/* Skill Breakdown (Radar) */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#1f2937" />
                  <PolarAngleAxis
                    dataKey="skill"
                    tick={{ fill: '#cbd5f5', fontSize: 11 }}
                  />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, 100]}
                    tick={false}
                    axisLine={false}
                  />
                  <Radar
                    name="Readiness"
                    dataKey="value"
                    stroke="hsl(245, 58%, 51%)"
                    fill="hsl(245, 58%, 51%)"
                    fillOpacity={0.25}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Continue Practice */}
        <Card>
          <CardHeader>
            <CardTitle>Continue Practice</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-slate-400">
                  Last topic
                </div>
                <div className="mt-1 text-sm font-medium text-slate-50">
                  Dynamic Programming
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Progress</span>
                  <span className="text-slate-300">3 / 10</span>
                </div>
                <ProgressBar value={3} max={10} />
              </div>
              <button
                type="button"
                className="mt-2 inline-flex items-center justify-center px-4 py-2 rounded-md text-xs font-medium bg-primary text-white hover:bg-primary/90 transition-colors"
              >
                Continue
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Goals */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Goals</CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <div className="flex items-center justify-between text-xs text-slate-300 mb-1">
                <span>Problems Solved</span>
                <span>12 / 20 this week</span>
              </div>
              <ProgressBar value={12} max={20} />
              <DayDots />
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Assessments */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Upcoming Assessments</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center justify-between border-b border-slate-800/60 pb-3 last:border-b-0 last:pb-0">
                <div>
                  <div className="font-medium text-slate-50">DSA Mock Test</div>
                  <div className="text-xs text-slate-400">Tomorrow &bull; 10:00 AM</div>
                </div>
              </li>
              <li className="flex items-center justify-between border-b border-slate-800/60 pb-3 last:border-b-0 last:pb-0">
                <div>
                  <div className="font-medium text-slate-50">System Design Review</div>
                  <div className="text-xs text-slate-400">Wed &bull; 2:00 PM</div>
                </div>
              </li>
              <li className="flex items-center justify-between last:border-b-0 last:pb-0">
                <div>
                  <div className="font-medium text-slate-50">HR Interview Prep</div>
                  <div className="text-xs text-slate-400">Friday &bull; 11:00 AM</div>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default Dashboard;

