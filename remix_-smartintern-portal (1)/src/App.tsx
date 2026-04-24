import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider, useStore } from './store';
import { Navigation } from './components/Navigation';

import { Landing } from './pages/Landing';
import { StudentDashboard } from './pages/student/Dashboard';
import { FindInternships } from './pages/student/FindInternships';
import { StudentProfilePage } from './pages/student/Profile';
import { StudentApplications } from './pages/student/Applications';
import { StudentNotifications } from './pages/student/Notifications';

import { AdminDashboard } from './pages/admin/Dashboard';
import { ManageInternships } from './pages/admin/ManageInternships';

function ProtectedRoute({ allowedRole, children }: { allowedRole: 'student' | 'admin', children: React.ReactNode }) {
  const { role } = useStore();
  if (!role) return <Navigate to="/login" replace />;
  if (role !== allowedRole) return <Navigate to="/" replace />;
  return <>{children}</>;
}

function AppRoutes() {
  const { role } = useStore();

  if (!role) {
    return (
      <Routes>
        <Route path="/login" element={<Landing />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 p-6 gap-6 overflow-hidden">
      <Navigation />
      <main className="flex-1 bg-transparent overflow-y-auto custom-scrollbar h-full rounded-[32px]">
        <Routes>
          {role === 'student' ? (
            <>
              <Route path="/" element={<StudentDashboard />} />
              <Route path="/internships" element={<FindInternships />} />
              <Route path="/profile" element={<StudentProfilePage />} />
              <Route path="/applications" element={<StudentApplications />} />
              <Route path="/notifications" element={<StudentNotifications />} />
            </>
          ) : (
            <>
              <Route path="/" element={<AdminDashboard />} />
              <Route path="/manage-internships" element={<ManageInternships />} />
            </>
          )}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </StoreProvider>
  );
}
