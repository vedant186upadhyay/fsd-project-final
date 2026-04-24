import React from 'react';
import { Internship, ApplicationStatus } from '../../types';
import { MapPin, IndianRupee, Clock, CheckCircle, Clock3, XCircle } from 'lucide-react';
import { cn } from '../../utils';

interface InternshipCardProps {
  internship: Internship;
  onApply?: () => void;
  applicationStatus?: ApplicationStatus;
  matchScore?: number;
}

export const InternshipCard: React.FC<InternshipCardProps> = ({ internship, onApply, applicationStatus, matchScore }) => {
  const statusConfig = {
    applied: { color: 'text-blue-700 bg-blue-50 border-blue-200', icon: Clock3, label: 'Applied' },
    under_review: { color: 'text-yellow-700 bg-yellow-50 border-yellow-200', icon: Clock3, label: 'Under Review' },
    shortlisted: { color: 'text-green-700 bg-green-50 border-green-200', icon: CheckCircle, label: 'Shortlisted' },
    accepted: { color: 'text-green-700 bg-green-50 border-green-200', icon: CheckCircle, label: 'Accepted' },
    rejected: { color: 'text-red-700 bg-red-50 border-red-200', icon: XCircle, label: 'Rejected' },
  };

  const StatusIcon = applicationStatus ? statusConfig[applicationStatus].icon : null;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{internship.title}</h3>
          <div className="text-gray-600 font-medium">{internship.company}</div>
        </div>
        {matchScore !== undefined && (
          <div className="flex flex-col items-end">
            <span className="text-sm font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-md">
              {matchScore}% Match
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
        <div className="flex items-center gap-1.5">
          <MapPin size={16} />
          {internship.location}
        </div>
        <div className="flex items-center gap-1.5">
          <IndianRupee size={16} />
          {internship.stipend}
        </div>
        <div className="flex items-center gap-1.5">
          <Clock size={16} />
          {new Date(internship.postedAt).toLocaleDateString()}
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{internship.description}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {internship.skillsRequired.map((skill, idx) => (
          <span key={idx} className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-medium">
            {skill}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
        {applicationStatus ? (
          <div className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-semibold border",
            statusConfig[applicationStatus].color
          )}>
            {StatusIcon && <StatusIcon size={16} />}
            {statusConfig[applicationStatus].label}
          </div>
        ) : (
          <button
            onClick={onApply}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Apply Now
          </button>
        )}
      </div>
    </div>
  );
}
