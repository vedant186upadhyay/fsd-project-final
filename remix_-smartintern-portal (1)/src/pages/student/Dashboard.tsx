import React from 'react';
import { useStore } from '../../store';
import { Link } from 'react-router-dom';
import { Search, ChevronRight, Activity, TrendingUp } from 'lucide-react';
import { cn } from '../../utils';

export function StudentDashboard() {
  const { studentProfile, applications, internships } = useStore();

  const recentApps = applications
    .filter(a => a.studentId === studentProfile?.id)
    .sort((a, b) => new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime())
    .slice(0, 3);

  const calculateMatch = (requiredSkills: string[], studentSkills: string[]) => {
    if (!studentSkills.length || !requiredSkills.length) return 0;
    const matchCount = requiredSkills.filter(skill => 
      studentSkills.some(s => s.toLowerCase() === skill.toLowerCase())
    ).length;
    return Math.round((matchCount / requiredSkills.length) * 100);
  };

  const recommended = internships
    .filter(i => !applications.some(a => a.internshipId === i.id && a.studentId === studentProfile?.id))
    .map(i => ({
      ...i,
      matchScore: studentProfile ? calculateMatch(i.skillsRequired, studentProfile.skills) : 0
    }))
    .sort((a, b) => b.matchScore - a.matchScore);

  return (
    <div className="flex flex-col gap-6 h-full p-8 pt-6">
      <header className="flex justify-between items-center shrink-0">
        <h1 className="text-2xl font-bold text-slate-800">Discover Internships</h1>
        <div className="flex gap-4 items-center">
          <div className="bg-white border border-slate-200 px-4 py-2 rounded-full flex items-center gap-3 w-80 shadow-sm">
            <Search className="w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by skills, company..." 
              className="bg-transparent border-none outline-none text-sm w-full text-slate-600"
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 grid-rows-none xl:grid-rows-6 gap-6 h-full min-h-[600px] flex-1">
        
        {/* Left Column: Profile Card */}
        <div className="col-span-1 xl:col-span-3 xl:row-span-3 bento-card border-none match-gradient">
          <span className="text-xs font-semibold uppercase tracking-wider opacity-80 mb-2">Top Candidate</span>
          <h2 className="text-2xl font-bold mb-1 text-white">{studentProfile?.name}</h2>
          <p className="text-sm opacity-90 text-white">Student User</p>
          
          <div className="mt-6 space-y-4">
            <div className="bg-white/20 p-4 rounded-xl">
              <div className="flex justify-between mb-1 text-white">
                <span className="text-xs">Profile Completion</span>
                <span className="text-xs font-bold">92%</span>
              </div>
              <div className="h-1.5 w-full bg-white/20 rounded-full">
                <div className="h-full bg-white rounded-full w-[92%]"></div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {studentProfile?.skills.slice(0,4).map(skill => (
                <span key={skill} className="px-3 py-1 bg-white/20 rounded-lg text-xs text-white">
                  {skill}
                </span>
              ))}
              {(!studentProfile?.skills || studentProfile.skills.length === 0) && (
                 <span className="text-xs text-white/70 italic">No skills added yet</span>
              )}
            </div>
          </div>
        </div>

        {/* Center Column: Recommended Internships */}
        <div className="col-span-1 xl:col-span-6 xl:row-span-6 bento-card">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800">Recommended for you</h3>
            <Link to="/internships" className="text-xs text-indigo-600 font-semibold hover:underline">View All</Link>
          </div>
          <div className="space-y-4 overflow-y-auto custom-scrollbar pr-2 flex-1">
            {recommended.length > 0 ? recommended.map((internship, idx) => (
              <div key={internship.id} className={cn(
                "p-4 border border-slate-100 rounded-2xl flex items-center justify-between transition-colors hover:bg-slate-50",
                idx === 0 && "bg-slate-50"
              )}>
                <div className="flex gap-4">
                  <div className={cn(
                    "w-12 h-12 bg-white rounded-xl border border-slate-200 flex items-center justify-center font-bold text-xl",
                    idx === 0 ? "text-indigo-500" : idx === 1 ? "text-slate-800" : "text-blue-600"
                  )}>
                    {internship.company.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{internship.title}</h4>
                    <p className="text-xs text-slate-500">{internship.company} • {internship.location}</p>
                  </div>
                </div>
                <div className="text-right flex flex-col items-end">
                  <span className={cn(
                    "inline-block px-3 py-1 rounded-lg text-[10px] font-bold mb-2 uppercase tracking-wide",
                    internship.matchScore > 80 ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                  )}>
                    {internship.matchScore}% MATCH
                  </span>
                </div>
              </div>
            )) : (
              <div className="text-sm text-slate-500 pt-4">No recommendations to show.</div>
            )}
          </div>
        </div>

        {/* Right Column Top: Apply Tracking */}
        <div className="col-span-1 xl:col-span-3 xl:row-span-4 bento-card">
          <div className="flex justify-between items-center mb-6 shrink-0">
            <h3 className="font-bold text-slate-800">Apply Tracking</h3>
            <Link to="/applications" className="text-slate-400 hover:text-indigo-600">
               <ChevronRight size={16} />
            </Link>
          </div>
          <div className="space-y-6 flex-1 overflow-y-auto custom-scrollbar pr-2">
            {recentApps.length > 0 ? recentApps.map((app, idx) => {
               const internship = internships.find(i => i.id === app.internshipId);
               return (
                <div key={app.id} className="relative pl-6 border-l-2 border-slate-100">
                  <div className={cn(
                    "absolute -left-[9px] top-0 w-4 h-4 rounded-full border-4 border-white",
                    app.status === 'shortlisted' ? "bg-indigo-600" : app.status === 'accepted' ? "bg-green-500" : "bg-slate-300"
                  )}></div>
                  <p className="text-xs font-bold text-slate-800">{internship?.company || 'Unknown'}</p>
                  <p className="text-[10px] text-slate-400 mb-1">{internship?.title}</p>
                  <span className={cn(
                    "text-[10px] px-2 py-0.5 rounded capitalize font-medium",
                    app.status === 'shortlisted' ? "bg-indigo-50 text-indigo-600" : app.status === 'accepted' ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-600"
                  )}>
                    {app.status.replace('_', ' ')}
                  </span>
                </div>
               );
            }) : (
              <p className="text-xs text-slate-400">No recent applications.</p>
            )}
          </div>
          
          <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200 flex flex-col items-center justify-center shrink-0">
            <p className="text-[10px] text-slate-400 font-medium mb-2 uppercase break-all">
              {studentProfile?.resumeUrl || 'NO_RESUME_UPLOADED.PDF'}
            </p>
            <Link to="/profile" className="text-[10px] font-bold text-indigo-600 underline">REPLACE FILE</Link>
          </div>
        </div>

        {/* Left Column Bottom: Skill Analysis */}
        <div className="col-span-1 xl:col-span-3 xl:row-span-3 bento-card bg-slate-900 border-none text-white justify-center items-center text-center">
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-3">
             <Activity className="w-6 h-6 text-indigo-400" />
          </div>
          <h4 className="font-bold text-sm">Skill Analysis</h4>
          <p className="text-[11px] opacity-60 mt-2 px-4 leading-relaxed">
            Learn <b>System Design</b> to unlock 14 more high-match internships.
          </p>
          <Link to="/profile" className="mt-4 w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold transition-colors">
            Upgrade Skills
          </Link>
        </div>

        {/* Right Column Bottom: Insights */}
        <div className="col-span-1 xl:col-span-3 xl:row-span-2 bento-card justify-between">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm font-bold text-slate-800">Insights</h3>
            <TrendingUp className="w-4 h-4 text-slate-300" />
          </div>
          <div className="flex gap-2 items-end h-12 mb-3">
            <div className="flex-1 bg-slate-100 rounded-t h-[60%]"></div>
            <div className="flex-1 bg-slate-100 rounded-t h-[40%]"></div>
            <div className="flex-1 bg-indigo-500 rounded-t h-[90%]"></div>
            <div className="flex-1 bg-slate-100 rounded-t h-[50%]"></div>
            <div className="flex-1 bg-slate-100 rounded-t h-[70%]"></div>
          </div>
          <p className="text-[10px] text-slate-400">Profile views up by <b className="text-slate-600">12%</b> this week</p>
        </div>

      </div>
    </div>
  );
}

