import React, { useState } from 'react';
import { useStore } from '../../store';
import { ApplicationStatus } from '../../types';
import { User, CheckCircle, XCircle, Search } from 'lucide-react';
import { cn } from '../../utils';

export function AdminDashboard() {
  const { applications, internships, updateApplicationStatus } = useStore();
  const [filter, setFilter] = useState<'all' | 'pending' | 'reviewed'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Note: We don't have multiple students mapped in the store for simplicity, 
  // but we assume the application studentId points to "John Doe".

  const filteredApplications = applications
    .filter(app => {
      if (filter === 'pending') return app.status === 'applied' || app.status === 'under_review';
      if (filter === 'reviewed') return app.status === 'shortlisted' || app.status === 'rejected' || app.status === 'accepted';
      return true;
    })
    .sort((a, b) => new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime());

  const handleUpdateStatus = (appId: string, status: ApplicationStatus) => {
    updateApplicationStatus(appId, status);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Review and manage student applications.</p>
      </div>

      <div className="flex gap-4 mb-6">
        <div className="flex-1 max-w-md relative">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
           <input
             type="text"
             placeholder="Search applications..."
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
           />
        </div>
        <select 
          className="border border-gray-200 rounded-lg px-4 py-2 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={filter}
          onChange={(e) => setFilter(e.target.value as any)}
        >
          <option value="all">All Applications</option>
          <option value="pending">Pending Review</option>
          <option value="reviewed">Reviewed</option>
        </select>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {filteredApplications.length > 0 ? (
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200 text-sm text-gray-600 font-medium">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Applied For</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 rounded-tr-xl">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredApplications.map(app => {
                const internship = internships.find(i => i.id === app.internshipId);
                return (
                  <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                          <User size={16} />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">Student Name</p>
                          <p className="text-xs text-gray-500">View Profile</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {internship?.title || 'Unknown Internship'}
                      <div className="text-gray-500 font-normal text-xs">{internship?.company}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(app.appliedAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2.5 py-1 rounded-md text-xs font-semibold capitalize",
                        app.status === 'applied' || app.status === 'under_review' ? 'bg-yellow-50 text-yellow-700' :
                        app.status === 'shortlisted' || app.status === 'accepted' ? 'bg-green-50 text-green-700' :
                        'bg-red-50 text-red-700'
                      )}>
                        {app.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        {(app.status === 'applied' || app.status === 'under_review') && (
                          <>
                            <button
                              onClick={() => handleUpdateStatus(app.id, 'shortlisted')}
                              className="p-1.5 text-green-600 hover:bg-green-50 rounded-md transition-colors"
                              title="Shortlist"
                            >
                              <CheckCircle size={18} />
                            </button>
                            <button
                              onClick={() => handleUpdateStatus(app.id, 'rejected')}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                              title="Reject"
                            >
                              <XCircle size={18} />
                            </button>
                          </>
                        )}
                        {app.status === 'shortlisted' && (
                          <button
                            onClick={() => handleUpdateStatus(app.id, 'accepted')}
                            className="text-xs font-semibold px-2 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition"
                          >
                            Accept Offer
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="p-12 text-center text-gray-500">
            No applications found for the selected filter.
          </div>
        )}
      </div>
    </div>
  );
}
