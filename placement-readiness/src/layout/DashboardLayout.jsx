import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Code2,
  ClipboardList,
  BookOpen,
  UserCircle
} from 'lucide-react';

const navItems = [
  { to: '/app', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/app/practice', label: 'Practice', icon: Code2 },
  { to: '/app/assessments', label: 'Assessments', icon: ClipboardList },
  { to: '/app/resources', label: 'Resources', icon: BookOpen },
  { to: '/app/profile', label: 'Profile', icon: UserCircle }
];

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-slate-950/80 backdrop-blur flex flex-col">
        <div className="px-6 py-5 border-b border-slate-800">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Placement Readiness
          </div>
          <div className="mt-1 text-lg font-semibold text-slate-50">
            Placement Prep
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  [
                    'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary/15 text-primary'
                      : 'text-slate-300 hover:bg-slate-900 hover:text-slate-50'
                  ].join(' ')
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
        <div className="px-4 py-4 border-t border-slate-800 text-xs text-slate-500">
          Ready for your next offer.
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex items-center justify-between px-8 py-4 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
          <div>
            <h1 className="text-lg font-semibold text-slate-50">
              Placement Prep
            </h1>
            <p className="text-xs text-slate-400">
              Your calm workspace for interview readiness.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-sm font-medium text-slate-100">
                Candidate
              </div>
              <div className="text-xs text-slate-400">placement@you.com</div>
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-sm font-semibold text-white">
              P
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 px-8 py-6 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;

