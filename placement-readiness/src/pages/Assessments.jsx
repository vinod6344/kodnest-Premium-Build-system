import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { History, Calendar, Building2, Briefcase, TrendingUp } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card.jsx';
import { loadHistory } from '../lib/analysis.js';

function formatDate(isoString) {
  if (!isoString) return 'Unknown date';
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

function getScoreColor(score) {
  if (score >= 80) return 'text-emerald-400';
  if (score >= 60) return 'text-amber-400';
  return 'text-rose-400';
}

function getScoreBg(score) {
  if (score >= 80) return 'bg-emerald-500/10 border-emerald-500/30';
  if (score >= 60) return 'bg-amber-500/10 border-amber-500/30';
  return 'bg-rose-500/10 border-rose-500/30';
}

function Assessments() {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const handleViewResult = (id) => {
    navigate(`/results?id=${id}`);
  };

  if (history.length === 0) {
    return (
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <History className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-semibold text-slate-50">Analysis History</h2>
        </div>
        <Card>
          <CardContent className="py-12">
            <div className="text-center">
              <History className="w-12 h-12 text-slate-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-200 mb-2">No analyses yet</h3>
              <p className="text-sm text-slate-400 max-w-md mx-auto">
                Go to the Dashboard and analyze a job description to see your history here.
                All analyses are saved locally in your browser.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <History className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-semibold text-slate-50">Analysis History</h2>
        </div>
        <span className="text-xs text-slate-400">
          {history.length} {history.length === 1 ? 'analysis' : 'analyses'} saved
        </span>
      </div>

      <div className="space-y-4">
        {history.map((entry) => (
          <Card
            key={entry.id}
            className="cursor-pointer transition-all hover:border-primary/50 hover:bg-slate-900/50"
            onClick={() => handleViewResult(entry.id)}
          >
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    {entry.company ? (
                      <div className="flex items-center gap-1.5 text-sm font-medium text-slate-200">
                        <Building2 className="w-3.5 h-3.5 text-slate-400" />
                        {entry.company}
                      </div>
                    ) : (
                      <span className="text-sm text-slate-500">Unknown company</span>
                    )}
                    {entry.role && (
                      <>
                        <span className="text-slate-600">·</span>
                        <div className="flex items-center gap-1.5 text-sm text-slate-300">
                          <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                          {entry.role}
                        </div>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Calendar className="w-3 h-3" />
                    {formatDate(entry.createdAt)}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${getScoreBg(
                      entry.readinessScore
                    )}`}
                  >
                    <TrendingUp className="w-3.5 h-3.5 text-slate-400" />
                    <span className={`text-sm font-semibold ${getScoreColor(entry.readinessScore)}`}>
                      {entry.readinessScore}/100
                    </span>
                  </div>
                  <div className="text-xs text-primary font-medium">
                    View Results →
                  </div>
                </div>
              </div>

              {entry.extractedSkills && (
                <div className="mt-3 pt-3 border-t border-slate-800/60">
                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(entry.extractedSkills.categories || {}).map(([category, skills]) =>
                      skills.slice(0, 3).map((skill) => (
                        <span
                          key={`${category}-${skill}`}
                          className="inline-flex items-center rounded-full border border-slate-700 px-2 py-0.5 text-[10px] text-slate-300 bg-slate-950/60"
                        >
                          {skill}
                        </span>
                      ))
                    )}
                    {entry.extractedSkills.generalFresherStack && (
                      <span className="inline-flex items-center rounded-full border border-slate-700 px-2 py-0.5 text-[10px] text-slate-300 bg-slate-950/60">
                        General fresher stack
                      </span>
                    )}
                    {Object.values(entry.extractedSkills.categories || {}).flat().length > 3 && (
                      <span className="inline-flex items-center rounded-full border border-slate-700 px-2 py-0.5 text-[10px] text-slate-400 bg-slate-950/60">
                        +{Object.values(entry.extractedSkills.categories || {}).flat().length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Assessments;

