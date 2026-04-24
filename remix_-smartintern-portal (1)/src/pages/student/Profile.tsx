import React, { useState } from 'react';
import { useStore } from '../../store';
import { User, FileText, Plus, X } from 'lucide-react';

export function StudentProfilePage() {
  const { studentProfile, updateProfile, uploadResume } = useStore();
  const [newSkill, setNewSkill] = useState('');
  const [resumeName, setResumeName] = useState(studentProfile?.resumeUrl || '');

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSkill.trim() && studentProfile && !studentProfile.skills.includes(newSkill.trim())) {
      updateProfile({ skills: [...studentProfile.skills, newSkill.trim()] });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    if (studentProfile) {
      updateProfile({ skills: studentProfile.skills.filter(s => s !== skillToRemove) });
    }
  };

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setResumeName(file.name);
      uploadResume(file.name);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">My Profile</h1>
        <p className="text-gray-600">Update your skills and resume to get better internship matches.</p>
      </div>

      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
              <User size={32} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{studentProfile?.name}</h2>
              <p className="text-gray-500">{studentProfile?.email}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Skills</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {studentProfile?.skills.map(skill => (
              <span key={skill} className="px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-medium flex items-center gap-1.5">
                {skill}
                <button onClick={() => handleRemoveSkill(skill)} className="hover:text-red-500 hover:bg-red-50 rounded-full p-0.5 transition-colors">
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
          <form onSubmit={handleAddSkill} className="flex gap-2 max-w-sm">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add a new skill (e.g. React)"
              className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-1">
              <Plus size={18} />
              Add
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-900">Resume</h3>
            {resumeName && (
              <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md">
                Verified
              </span>
            )}
          </div>
          
          <div className="relative group">
            {resumeName ? (
              <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-100 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center">
                    <FileText size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm truncate max-w-[200px]">{resumeName}</p>
                    <p className="text-xs text-gray-500">Last updated recently</p>
                  </div>
                </div>
                <div className="relative">
                  <input 
                    type="file" 
                    accept=".pdf,.doc,.docx"
                    onChange={handleResumeUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <button className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                    Update Resume
                  </button>
                </div>
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center hover:border-blue-500 transition-colors bg-gray-50 relative">
                <input 
                  type="file" 
                  accept=".pdf,.doc,.docx"
                  onChange={handleResumeUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <FileText size={24} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Upload your resume</p>
                    <p className="text-sm text-gray-500 mt-1">PDF, DOC up to 5MB</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
