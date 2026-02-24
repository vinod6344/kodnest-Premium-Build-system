import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card.jsx';
import ReadinessCircle from '../components/ReadinessCircle.jsx';
import { getAnalysisById } from '../lib/analysis.js';

function groupSkills(extracted) {
  if (!extracted) return [];
  const out = [];
  const categories = extracted.categories || {};
  Object.entries(categories).forEach(([key, skills]) => {
    if (!skills || skills.length === 0) return;
    let label = key;
    if (key === 'coreCs') label = 'Core CS';
    if (key === 'languages') label = 'Languages';
    if (key === 'web') label = 'Web';
    if (key === 'data') label = 'Data';
    if (key === 'cloud') label = 'Cloud / DevOps';
    if (key === 'testing') label = 'Testing';
    out.push({ label, skills });
  });

  if (extracted.generalFresherStack && out.length === 0) {
    out.push({
      label: 'Profile',
      skills: ['General fresher stack']
    });
  }

  return out;
}

function buildRadarData(entry) {
  const base = {
    DSA: 60,
    'System Design': 55,
    Communication: 65,
    Resume: 70,
    Aptitude: 60
  };
  if (!entry || !entry.extractedSkills) {
    return [
      { skill: 'DSA', value: base.DSA },
      { skill: 'System Design', value: base['System Design'] },
      { skill: 'Communication', value: base.Communication },
      { skill: 'Resume', value: base.Resume },
      { skill: 'Aptitude', value: base.Aptitude }
    ];
  }

  const skills = entry.extractedSkills;
  if (skills.categories.coreCs?.includes('DSA')) base.DSA = 80;
  if (skills.categories.coreCs) base['System Design'] = 65;
  if (skills.meta?.hasCommunication) base.Communication = 80;
  if (skills.meta?.hasResume) base.Resume = 85;
  if (skills.meta?.hasAptitude) base.Aptitude = 75;

  return [
    { skill: 'DSA', value: base.DSA },
    { skill: 'System Design', value: base['System Design'] },
    { skill: 'Communication', value: base.Communication },
    { skill: 'Resume', value: base.Resume },
    { skill: 'Aptitude', value: base.Aptitude }
  ];
}

function Results() {
  const [searchParams] = useSearchParams();
  const [entry, setEntry] = useState(null);

  useEffect(() => {
    const id = searchParams.get('id');
    const analysis = getAnalysisById(id);
    setEntry(analysis);
  }, [searchParams]);

  if (!entry) {
    return (
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl font-semibold text-slate-50">Results</h2>
        <p className="mt-2 text-sm text-slate-300">
          No analysis found. Run a new analysis from the Dashboard, then return
          here from History.
        </p>
      </div>
    );
  }

  const groupedSkills = groupSkills(entry.extractedSkills);
  const radarData = buildRadarData(entry);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-baseline justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-50">Results</h2>
          <p className="mt-1 text-xs text-slate-400">
            Latest analysis for{' '}
            <span className="text-slate-200">
              {entry.company || 'Unknown company'}
            </span>{' '}
            {entry.role ? `· ${entry.role}` : ''}
          </p>
        </div>
        <div className="text-xs text-slate-400">
          Score{' '}
          <span className="text-slate-100">{entry.readinessScore}/100</span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Overall Readiness</CardTitle>
          </CardHeader>
          <CardContent>
            <ReadinessCircle score={entry.readinessScore} />
          </CardContent>
        </Card>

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

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Key Skills Extracted</CardTitle>
          </CardHeader>
          <CardContent>
            {groupedSkills.length === 0 ? (
              <p className="text-sm text-slate-400">
                No explicit skills detected. Treat this as a general fresher
                profile and focus on core CS and communication.
              </p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {groupedSkills.map((group) => (
                  <div key={group.label}>
                    <div className="text-xs font-semibold text-slate-300 mb-2">
                      {group.label}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center rounded-full border border-slate-700 px-2 py-0.5 text-[11px] text-slate-100 bg-slate-950/60"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Round-wise Preparation Checklist</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-sm text-slate-200">
              {entry.checklist.rounds.map((round) => (
                <div key={round.title}>
                  <div className="text-xs font-semibold text-slate-300 mb-1">
                    {round.title}
                  </div>
                  <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
                    {round.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>7-day Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-xs text-slate-300">
              {entry.plan.days.map((day) => (
                <div key={day.label}>
                  <div className="font-semibold text-slate-200 mb-1">
                    {day.label}
                  </div>
                  <ul className="list-disc list-inside space-y-1">
                    {day.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Likely Interview Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-1 text-sm text-slate-200">
              {entry.questions.map((q, idx) => (
                <li key={idx}>{q}</li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default Results;

