import React, { useEffect, useState, useCallback, useMemo } from 'react';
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
import { getAnalysisById, updateHistoryEntry } from '../lib/analysis.js';
import { Check, X, Copy, Download, Target } from 'lucide-react';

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

function SkillToggle({ skill, confidence, onToggle }) {
  const isKnow = confidence === 'know';
  return (
    <button
      onClick={() => onToggle(skill, isKnow ? 'practice' : 'know')}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] transition-all ${
        isKnow
          ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300'
          : 'border-amber-500/50 bg-amber-500/10 text-amber-300'
      }`}
      title={isKnow ? 'I know this - click to mark as need practice' : 'Need practice - click to mark as known'}
    >
      {isKnow ? (
        <>
          <Check className="w-3 h-3" />
          <span>I know this</span>
        </>
      ) : (
        <>
          <X className="w-3 h-3" />
          <span>Need practice</span>
        </>
      )}
    </button>
  );
}

function ExportButtons({ entry }) {
  const [copied, setCopied] = useState(null);

  const copyToClipboard = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Fallback not needed for modern browsers
    }
  };

  const planText = useMemo(() => {
    if (!entry?.plan?.days) return '';
    return entry.plan.days.map(day => 
      `${day.label}\n${day.items.map(item => `- ${item}`).join('\n')}`
    ).join('\n\n');
  }, [entry]);

  const checklistText = useMemo(() => {
    if (!entry?.checklist?.rounds) return '';
    return entry.checklist.rounds.map(round => 
      `${round.title}\n${round.items.map(item => `- ${item}`).join('\n')}`
    ).join('\n\n');
  }, [entry]);

  const questionsText = useMemo(() => {
    if (!entry?.questions) return '';
    return entry.questions.map((q, i) => `${i + 1}. ${q}`).join('\n');
  }, [entry]);

  const downloadTxt = () => {
    const content = [
      `Job Analysis Results`,
      `==================`,
      ``,
      `Company: ${entry.company || 'N/A'}`,
      `Role: ${entry.role || 'N/A'}`,
      `Readiness Score: ${entry.readinessScore}/100`,
      ``,
      `7-DAY PLAN`,
      `===========`,
      planText,
      ``,
      `ROUND-WISE CHECKLIST`,
      `=====================`,
      checklistText,
      ``,
      `LIKELY INTERVIEW QUESTIONS`,
      `===========================`,
      questionsText
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analysis-${entry.company || 'result'}-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => copyToClipboard(planText, 'plan')}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
      >
        <Copy className="w-3.5 h-3.5" />
        {copied === 'plan' ? 'Copied!' : 'Copy 7-day plan'}
      </button>
      <button
        onClick={() => copyToClipboard(checklistText, 'checklist')}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
      >
        <Copy className="w-3.5 h-3.5" />
        {copied === 'checklist' ? 'Copied!' : 'Copy round checklist'}
      </button>
      <button
        onClick={() => copyToClipboard(questionsText, 'questions')}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
      >
        <Copy className="w-3.5 h-3.5" />
        {copied === 'questions' ? 'Copied!' : 'Copy 10 questions'}
      </button>
      <button
        onClick={downloadTxt}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-primary text-white hover:bg-primary/90 transition-colors"
      >
        <Download className="w-3.5 h-3.5" />
        Download as TXT
      </button>
    </div>
  );
}

function ActionNextBox({ weakSkills, onStartPlan }) {
  if (weakSkills.length === 0) {
    return (
      <Card className="bg-emerald-500/5 border-emerald-500/20">
        <CardContent className="py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <Check className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-sm font-medium text-emerald-300">Great job!</div>
              <div className="text-xs text-emerald-400/70">
                You've marked all skills as known. Review your plan to stay sharp.
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-amber-500/5 border-amber-500/20">
      <CardContent className="py-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
            <Target className="w-5 h-5 text-amber-400" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-amber-300 mb-1">Focus Areas</div>
            <div className="text-xs text-amber-400/70 mb-2">
              Top skills to practice: {weakSkills.slice(0, 3).join(', ')}
            </div>
            <button
              onClick={onStartPlan}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 transition-colors"
            >
              Start Day 1 plan now
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function Results() {
  const [searchParams] = useSearchParams();
  const [entry, setEntry] = useState(null);
  const [skillConfidenceMap, setSkillConfidenceMap] = useState({});

  useEffect(() => {
    const id = searchParams.get('id');
    const analysis = getAnalysisById(id);
    if (analysis) {
      setEntry(analysis);
      // Load saved confidence map or initialize with 'practice' for all
      const savedMap = analysis.skillConfidenceMap || {};
      const allSkills = Object.values(analysis.extractedSkills?.categories || {}).flat();
      const initialMap = {};
      allSkills.forEach(skill => {
        initialMap[skill] = savedMap[skill] || 'practice';
      });
      setSkillConfidenceMap(initialMap);
    }
  }, [searchParams]);

  const handleSkillToggle = useCallback((skill, confidence) => {
    if (!entry) return;
    
    const newMap = { ...skillConfidenceMap, [skill]: confidence };
    setSkillConfidenceMap(newMap);
    
    // Persist to localStorage
    const updated = updateHistoryEntry(entry.id, { skillConfidenceMap: newMap });
    if (updated) {
      setEntry(updated);
    }
  }, [entry, skillConfidenceMap]);

  const liveScore = useMemo(() => {
    if (!entry) return 0;
    let score = entry.readinessScore;
    
    Object.entries(skillConfidenceMap).forEach(([skill, confidence]) => {
      if (confidence === 'know') {
        score += 2;
      } else {
        score -= 2;
      }
    });
    
    return Math.max(0, Math.min(100, score));
  }, [entry, skillConfidenceMap]);

  const weakSkills = useMemo(() => {
    return Object.entries(skillConfidenceMap)
      .filter(([_, confidence]) => confidence === 'practice')
      .map(([skill]) => skill);
  }, [skillConfidenceMap]);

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
        <div className="text-right">
          <div className="text-xs text-slate-400">
            Base Score{' '}
            <span className="text-slate-500">{entry.readinessScore}/100</span>
          </div>
          <div className="text-sm font-medium text-slate-200">
            Live Score{' '}
            <span className={liveScore >= 60 ? 'text-emerald-400' : liveScore >= 40 ? 'text-amber-400' : 'text-rose-400'}>
              {liveScore}/100
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Overall Readiness</CardTitle>
          </CardHeader>
          <CardContent>
            <ReadinessCircle score={liveScore} />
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
                        <div key={skill} className="flex items-center gap-2">
                          <span className="inline-flex items-center rounded-full border border-slate-700 px-2 py-0.5 text-[11px] text-slate-100 bg-slate-950/60">
                            {skill}
                          </span>
                          <SkillToggle
                            skill={skill}
                            confidence={skillConfidenceMap[skill] || 'practice'}
                            onToggle={handleSkillToggle}
                          />
                        </div>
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

        <Card id="plan-section">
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

        {/* Export Tools */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Export Tools</CardTitle>
          </CardHeader>
          <CardContent>
            <ExportButtons entry={entry} />
          </CardContent>
        </Card>

        {/* Action Next Box */}
        <div className="md:col-span-2">
          <ActionNextBox 
            weakSkills={weakSkills} 
            onStartPlan={() => {
              const planSection = document.getElementById('plan-section');
              planSection?.scrollIntoView({ behavior: 'smooth' });
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default Results;

