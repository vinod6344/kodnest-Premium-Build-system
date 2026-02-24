import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Code2, Video, BarChart3 } from 'lucide-react';

const features = [
  {
    title: 'Practice Problems',
    description: 'Solve curated coding sets aligned to real placement rounds.',
    icon: Code2
  },
  {
    title: 'Mock Interviews',
    description: 'Simulate live interview pressure with structured sessions.',
    icon: Video
  },
  {
    title: 'Track Progress',
    description: 'See where you stand with clear skill and topic visibility.',
    icon: BarChart3
  }
];

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      {/* Top nav (simple brand) */}
      <header className="px-8 py-5 flex items-center justify-between border-b border-slate-800">
        <div className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-400">
          Placement Readiness
        </div>
        <button
          type="button"
          className="text-xs text-slate-300 hover:text-slate-50 transition-colors"
          onClick={() => navigate('/app')}
        >
          Go to dashboard
        </button>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col">
        <section className="px-8 pt-16 pb-12 max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-50">
              Ace Your Placement
            </h1>
            <p className="mt-4 text-base md:text-lg text-slate-300 max-w-xl">
              Practice, assess, and prepare for your dream job in a focused
              environment that respects your time and energy.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/app')}
                className="inline-flex items-center justify-center px-6 py-2.5 rounded-md text-sm font-medium bg-primary text-white shadow-sm hover:bg-primary/90 transition-colors"
              >
                Get Started
              </button>
            </div>
          </div>
        </section>

        {/* Features grid */}
        <section className="px-8 pb-16 max-w-6xl mx-auto">
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="border border-slate-800 rounded-lg p-6 bg-slate-950/60"
                >
                  <div className="w-10 h-10 rounded-md bg-primary/15 text-primary flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-50">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 px-8 py-4 text-xs text-slate-500">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span>&copy; {new Date().getFullYear()} Placement Readiness Platform.</span>
          <span>Built for calm, consistent preparation.</span>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;

