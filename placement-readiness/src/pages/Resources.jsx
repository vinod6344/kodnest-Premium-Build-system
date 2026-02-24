import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card.jsx';
import { loadHistory } from '../lib/analysis.js';

function Resources() {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-slate-50">History</h2>
        <p className="mt-2 text-sm text-slate-300">
          View past analyses by company and role. Entries are stored locally in your
          browser so they persist across refreshes.
        </p>
      </div>

      {history.length === 0 ? (
        <p className="text-sm text-slate-400">
          No history yet. Run an analysis from the Dashboard to see it here.
        </p>
      ) : (
        <div className="space-y-3">
          {history.map((entry) => {
            const created = new Date(entry.createdAt);
            const dateLabel = created.toLocaleString(undefined, {
              dateStyle: 'medium',
              timeStyle: 'short'
            });
            return (
              <Card
                key={entry.id}
                className="cursor-pointer hover:border-primary/60 transition-colors"
                onClick={() => navigate(`/results?id=${entry.id}`)}
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                  <CardTitle>
                    {entry.company || 'Unknown company'}{' '}
                    {entry.role ? `· ${entry.role}` : ''}
                  </CardTitle>
                  <div className="text-xs text-slate-400">
                    Score{' '}
                    <span className="text-slate-100">
                      {entry.readinessScore}/100
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{dateLabel}</span>
                    <span className="truncate max-w-xs">
                      {entry.jdText.slice(0, 80) || 'No JD text stored.'}
                      {entry.jdText.length > 80 ? '…' : ''}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Resources;

