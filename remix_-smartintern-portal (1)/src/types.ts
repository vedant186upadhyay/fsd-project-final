export type UserRole = 'student' | 'admin';

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  skills: string[];
  resumeUrl?: string; // Fake URL
}

export interface Internship {
  id: string;
  title: string;
  company: string;
  description: string;
  skillsRequired: string[];
  location: string;
  stipend: string;
  postedAt: string;
}

export type ApplicationStatus = 'applied' | 'under_review' | 'shortlisted' | 'rejected' | 'accepted';

export interface Application {
  id: string;
  internshipId: string;
  studentId: string;
  status: ApplicationStatus;
  appliedAt: string;
}

export interface Notification {
  id: string;
  studentId: string;
  message: string;
  createdAt: string;
  read: boolean;
}
