import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from 'recharts';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent
} from '../components/ui/card.jsx';
import ReadinessCircle from '../components/ReadinessCircle.jsx';
import { analyzeJobDescription, saveToHistory, loadHistory } from '../lib/analysis.js';

const baseRadarData = [
  { skill: 'DSA', value: 75 },
  { skill: 'System Design', value: 60 },
  { skill: 'Communication', value: 80 },
  { skill: 'Resume', value: 85 },
  { skill: 'Aptitude', value: 70 }
];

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
  const navigate = useNavigate();
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [jdText, setJdText] = useState('');
  const [latestAnalysis, setLatestAnalysis] = useState(null);

  useEffect(() => {
    const history = loadHistory();
    if (history.length > 0) {
      setLatestAnalysis(history[0]);
    }
  }, []);

  const handleAnalyze = () => {
    if (!jdText.trim()) {
      return;
    }
    const analysis = analyzeJobDescription({ company, role, jdText });
    const saved = saveToHistory(analysis);
    setLatestAnalysis(saved);
    navigate(`/results?id=${saved.id}`);
  };

  const radarData = baseRadarData;
  const score = latestAnalysis?.readinessScore ?? 72;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="grid gap-4 md:grid-cols-[2fr,3fr]">
        <div>
          <h2 className="text-xl font-semibold text-slate-50">
            JD-based Readiness Analysis
          </h2>
          <p className="mt-1 text-xs text-slate-400 max-w-xl">
            Paste a job description with company and role to generate skills,
            checklists, and a 7-day plan. Analysis runs fully in your browser.
          </p>
        </div>
        <div className="flex items-end justify-end text-xs text-slate-400">
          {latestAnalysis ? (
            <span>
              Last analyzed:{' '}
              <span className="text-slate-200">
                {latestAnalysis.company || 'Unknown company'}
              </span>{' '}
              &middot; score {latestAnalysis.readinessScore}/100
            </span>
          ) : (
            <span>No analyses saved yet.</span>
          )}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Analyze a Job Description</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Company
                </label>
                <input
                  className="w-full h-9 rounded-md bg-slate-900 border border-slate-800 px-3 text-xs text-slate-100 focus:outline-none focus:border-primary"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g., Acme Corp"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Role
                </label>
                <input
                  className="w-full h-9 rounded-md bg-slate-900 border border-slate-800 px-3 text-xs text-slate-100 focus:outline-none focus:border-primary"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g., SDE-1, Frontend Engineer"
                />
              </div>
            </div>
            <div className="space-y-3 md:col-span-1">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Job Description
                </label>
                <textarea
                  className="w-full min-h-[120px] rounded-md bg-slate-900 border border-slate-800 px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-primary"
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                  placeholder="Paste the role description here. No data leaves your browser."
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleAnalyze}
                  className="inline-flex items-center justify-center px-5 py-2 rounded-md text-xs font-medium bg-primary text-white hover:bg-primary/90 transition-colors disabled:opacity-60"
                  disabled={!jdText.trim()}
                >
                  Analyze JD
                </button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Overall Readiness */}
        <Card>
          <CardHeader>
            <CardTitle>Overall Readiness</CardTitle>
          </CardHeader>
          <CardContent>
            <ReadinessCircle score={score} />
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

