import React, { createContext, useContext, useEffect, useState } from 'react';
import { Internship, Application, StudentProfile, Notification, UserRole } from './types';

interface StoreState {
  role: UserRole | null;
  studentProfile: StudentProfile | null;
  internships: Internship[];
  applications: Application[];
  notifications: Notification[];
}

interface StoreContextType extends StoreState {
  setRole: (role: UserRole | null) => void;
  updateProfile: (profile: Partial<StudentProfile>) => void;
  addInternship: (internship: Omit<Internship, 'id' | 'postedAt'>) => void;
  updateInternship: (id: string, internship: Partial<Internship>) => void;
  deleteInternship: (id: string) => void;
  applyForInternship: (internshipId: string) => void;
  updateApplicationStatus: (id: string, status: Application['status']) => void;
  markNotificationRead: (id: string) => void;
  uploadResume: (filename: string) => void;
}

const mockInternships: Internship[] = [
  {
    id: 'int-1',
    title: 'Frontend Developer Intern',
    company: 'TechCorp',
    description: 'Work on cutting edge React applications.',
    skillsRequired: ['React', 'TypeScript', 'Tailwind CSS'],
    location: 'Remote',
    stipend: '₹80,000/mo',
    postedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'int-2',
    title: 'Backend Engineering Intern',
    company: 'DataSys',
    description: 'Help build scalable Node.js microservices.',
    skillsRequired: ['Node.js', 'Express', 'MongoDB'],
    location: 'Bangalore',
    stipend: '₹25,000/mo',
    postedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: 'int-3',
    title: 'UI/UX Design Intern',
    company: 'Creative Studio',
    description: 'Design beautiful user interfaces using Figma.',
    skillsRequired: ['Figma', 'UI Design', 'Wireframing'],
    location: 'Mumbai',
    stipend: '₹20,000/mo',
    postedAt: new Date().toISOString(),
  }
];

const initialProfile: StudentProfile = {
  id: 'student-1',
  name: 'John Doe',
  email: 'john@example.com',
  skills: ['React', 'JavaScript'],
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole | null>(() => {
    return (localStorage.getItem('portal_role') as UserRole) || null;
  });
  
  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(() => {
    const saved = localStorage.getItem('portal_profile');
    return saved ? JSON.parse(saved) : initialProfile;
  });

  const [internships, setInternships] = useState<Internship[]>(() => {
    const saved = localStorage.getItem('portal_internships');
    return saved ? JSON.parse(saved) : mockInternships;
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem('portal_applications');
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('portal_notifications');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (role) localStorage.setItem('portal_role', role);
    else localStorage.removeItem('portal_role');
  }, [role]);

  useEffect(() => {
    localStorage.setItem('portal_profile', JSON.stringify(studentProfile));
  }, [studentProfile]);

  useEffect(() => {
    localStorage.setItem('portal_internships', JSON.stringify(internships));
  }, [internships]);

  useEffect(() => {
    localStorage.setItem('portal_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('portal_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const updateProfile = (profile: Partial<StudentProfile>) => {
    setStudentProfile(prev => prev ? { ...prev, ...profile } : null);
  };

  const addInternship = (data: Omit<Internship, 'id' | 'postedAt'>) => {
    const fresh: Internship = {
      ...data,
      id: `int-${Date.now()}`,
      postedAt: new Date().toISOString(),
    };
    setInternships(prev => [fresh, ...prev]);
  };

  const updateInternship = (id: string, data: Partial<Internship>) => {
    setInternships(prev => prev.map(i => i.id === id ? { ...i, ...data } : i));
  };
  
  const deleteInternship = (id: string) => {
    setInternships(prev => prev.filter(i => i.id !== id));
  };

  const applyForInternship = (internshipId: string) => {
    if (!studentProfile) return;
    const hasApplied = applications.some(a => a.internshipId === internshipId && a.studentId === studentProfile.id);
    if (hasApplied) return;

    const application: Application = {
      id: `app-${Date.now()}`,
      internshipId,
      studentId: studentProfile.id,
      status: 'applied',
      appliedAt: new Date().toISOString()
    };
    setApplications(prev => [application, ...prev]);

    // Send mock notification
    const internship = internships.find(i => i.id === internshipId);
    if (internship) {
      addNotification(studentProfile.id, `You successfully applied for ${internship.title} at ${internship.company}`);
    }
  };

  const updateApplicationStatus = (id: string, status: Application['status']) => {
    setApplications(prev => prev.map(app => {
      if (app.id === id) {
        return { ...app, status };
      }
      return app;
    }));

    // Send notification to student
    const app = applications.find(a => a.id === id);
    if (app) {
      const internship = internships.find(i => i.id === app.internshipId);
      addNotification(app.studentId, `Your application for ${internship?.title} is now: ${status.replace('_', ' ')}`);
    }
  };

  const addNotification = (studentId: string, message: string) => {
    const notif: Notification = {
      id: `notif-${Date.now()}`,
      studentId,
      message,
      createdAt: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [notif, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const uploadResume = (filename: string) => {
    updateProfile({ resumeUrl: filename });
  };

  return (
    <StoreContext.Provider value={{
      role,
      studentProfile,
      internships,
      applications,
      notifications,
      setRole,
      updateProfile,
      addInternship,
      updateInternship,
      deleteInternship,
      applyForInternship,
      updateApplicationStatus,
      markNotificationRead,
      uploadResume
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
};
