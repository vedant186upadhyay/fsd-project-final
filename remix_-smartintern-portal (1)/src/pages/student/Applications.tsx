import React from 'react';
import { useStore } from '../../store';
import { InternshipCard } from '../../components/internship/InternshipCard';

export function StudentApplications() {
  const { applications, internships, studentProfile } = useStore();

  const myApplications = applications
    .filter(a => a.studentId === studentProfile?.id)
    .sort((a, b) => new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime());

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">My Applications</h1>
        <p className="text-gray-600">Track the status of your internship applications here.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {myApplications.length > 0 ? (
          myApplications.map(app => {
            const internship = internships.find(i => i.id === app.internshipId);
            if (!internship) return null;
            return (
              <InternshipCard 
                key={app.id} 
                internship={internship} 
                applicationStatus={app.status} 
              />
            );
          })
        ) : (
          <div className="col-span-full text-center py-12 text-gray-500 bg-white rounded-xl border border-gray-200">
            You haven't applied to any internships yet.
          </div>
        )}
      </div>
    </div>
  );
}
