import React from 'react';
import { useStore } from '../store';
import { BookOpen, User, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Landing() {
  const { setRole } = useStore();
  const navigate = useNavigate();

  const handleLogin = (role: 'student' | 'admin') => {
    setRole(role);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-8 text-center bg-blue-600 text-white">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">SmartIntern</h1>
          <p className="text-blue-100">Find the perfect internship matching your skills.</p>
        </div>
        
        <div className="p-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 text-center">Select your role to continue</h2>
          
          <div className="space-y-4">
            <button
              onClick={() => handleLogin('student')}
              className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-100 hover:border-blue-600 hover:bg-blue-50 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <User size={20} />
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900">Student Portal</div>
                <div className="text-sm text-gray-500">Find and apply for internships</div>
              </div>
            </button>
            <button
              onClick={() => handleLogin('admin')}
              className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-100 hover:border-blue-600 hover:bg-blue-50 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Shield size={20} />
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900">Admin Portal</div>
                <div className="text-sm text-gray-500">Post and manage internships</div>
              </div>
            </button>
          </div>
        </div>
      </div>
      <div className="mt-8 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Smart Internship Finder Portal
      </div>
    </div>
  );
}
