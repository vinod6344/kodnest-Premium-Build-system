import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
import DashboardLayout from './layout/DashboardLayout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Practice from './pages/Practice.jsx';
import Assessments from './pages/Assessments.jsx';
import Resources from './pages/Resources.jsx';
import Profile from './pages/Profile.jsx';
import Results from './pages/Results.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/app" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="practice" element={<Practice />} />
        <Route path="assessments" element={<Assessments />} />
        <Route path="resources" element={<Resources />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      <Route path="/results" element={<DashboardLayout />}>
        <Route index element={<Results />} />
      </Route>
    </Routes>
  );
}

export default App;

