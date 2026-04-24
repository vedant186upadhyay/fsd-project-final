import React, { useState } from 'react';
import { useStore } from '../../store';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { Internship } from '../../types';

export function ManageInternships() {
  const { internships, addInternship, updateInternship, deleteInternship } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    company: '',
    description: '',
    skillsRequired: '',
    location: '',
    stipend: '',
  });

  const handleOpenNew = () => {
    setEditingId(null);
    setFormData({ title: '', company: '', description: '', skillsRequired: '', location: '', stipend: '' });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (internship: Internship) => {
    setEditingId(internship.id);
    setFormData({
      title: internship.title,
      company: internship.company,
      description: internship.description,
      skillsRequired: internship.skillsRequired.join(', '),
      location: internship.location,
      stipend: internship.stipend,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const skills = formData.skillsRequired.split(',').map(s => s.trim()).filter(Boolean);
    const data = { ...formData, skillsRequired: skills };

    if (editingId) {
      updateInternship(editingId, data);
    } else {
      addInternship(data);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Manage Listings</h1>
          <p className="text-gray-600">Add, edit, or remove internship listings.</p>
        </div>
        <button 
          onClick={handleOpenNew}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-sm"
        >
          <Plus size={20} />
          New Listing
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <ul className="divide-y divide-gray-100">
          {internships.map(internship => (
            <li key={internship.id} className="p-6 flex items-start justify-between hover:bg-gray-50 transition-colors">
              <div>
                <h3 className="font-bold text-gray-900 text-lg">{internship.title}</h3>
                <p className="text-gray-600 font-medium mb-2">{internship.company}</p>
                <div className="flex flex-wrap gap-2">
                  {internship.skillsRequired.map((s, i) => (
                    <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-semibold rounded-md">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleOpenEdit(internship)}
                  className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Edit2 size={18} />
                </button>
                <button 
                  onClick={() => deleteInternship(internship.id)}
                  className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </li>
          ))}
          {internships.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              No internships posted yet.
            </div>
          )}
        </ul>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-xl shadow-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h2 className="text-lg font-bold text-gray-900">{editingId ? 'Edit Listing' : 'New Listing'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-gray-900">
                <Trash2 className="w-5 h-5 hidden" /> {/* dummy icon to balance */}
                &times;
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Title</label>
                  <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Company</label>
                  <input required type="text" value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                <textarea required rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Skills Required (comma separated)</label>
                <input required type="text" placeholder="e.g. React, Node.js, Design" value={formData.skillsRequired} onChange={e => setFormData({...formData, skillsRequired: e.target.value})} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Location</label>
                  <input required type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Stipend</label>
                  <input required type="text" placeholder="e.g. ₹25,000/mo" value={formData.stipend} onChange={e => setFormData({...formData, stipend: e.target.value})} className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                </div>
              </div>
              <div className="pt-4 flex justify-end gap-3 border-t">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 font-medium text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
                <button type="submit" className="px-4 py-2 font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700">{editingId ? 'Save Changes' : 'Post Internship'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
