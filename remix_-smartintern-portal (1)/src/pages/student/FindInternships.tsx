import React from 'react';
import { useStore } from '../../store';
import { InternshipCard } from '../../components/internship/InternshipCard';
import { Search } from 'lucide-react';

export function FindInternships() {
  const { internships, studentProfile, applyForInternship, applications } = useStore();
  const [searchTerm, setSearchTerm] = React.useState('');

  const handleApply = (id: string) => {
    applyForInternship(id);
  };

  const calculateMatch = (requiredSkills: string[], studentSkills: string[]) => {
    if (!studentSkills.length || !requiredSkills.length) return 0;
    const matchCount = requiredSkills.filter(skill => 
      studentSkills.some(s => s.toLowerCase() === skill.toLowerCase())
    ).length;
    return Math.round((matchCount / requiredSkills.length) * 100);
  };

  const filteredInternships = internships
    .filter(i => 
      i.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      i.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.skillsRequired.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .map(i => ({
      ...i,
      matchScore: studentProfile ? calculateMatch(i.skillsRequired, studentProfile.skills) : 0
    }))
    .sort((a, b) => b.matchScore - a.matchScore);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Find Internships</h1>
        <p className="text-gray-600">Discover and apply to internships that match your skills.</p>
      </div>

      <div className="mb-8 relative max-w-xl">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search by title, company, or skills..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow shadow-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredInternships.map(internship => {
          const application = applications.find(a => a.internshipId === internship.id && a.studentId === studentProfile?.id);
          return (
            <InternshipCard 
              key={internship.id}
              internship={internship}
              matchScore={internship.matchScore}
              applicationStatus={application?.status}
              onApply={() => handleApply(internship.id)}
            />
          );
        })}
        {filteredInternships.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-500">
            No internships found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}
