export type AssignmentPriority = 'Low' | 'Medium' | 'High';

export type AssignmentStatus = 'Not Started' | 'In Progress' | 'Completed';

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  description: string;
  dueDate: string; // YYYY-MM-DD
  priority: AssignmentPriority;
  status: AssignmentStatus;
  createdAt: string;
}

export interface AssignmentFormData {
  title: string;
  subject: string;
  description: string;
  dueDate: string;
  priority: AssignmentPriority;
  status: AssignmentStatus;
}

export interface StudentUser {
  id: string;
  fullName: string;
  email: string;
  password: string;
  major?: string;
}

export interface SessionUser {
  id: string;
  fullName: string;
  email: string;
  major?: string;
}

export interface BannerMessage {
  id: number;
  type: 'success' | 'error';
  text: string;
}

export type ActivePage = 'dashboard' | 'assignments';

export interface AssignmentFilterPreset {
  status?: string;
  subject?: string;
  priority?: string;
}

export interface CampusScheduleItem {
  id: string;
  dayLabel: string;
  timeRange: string;
  courseCode: string;
  courseName: string;
  location: string;
  instructor: string;
  isUpNext?: boolean;
}

export interface CampusAnnouncement {
  id: string;
  category: string;
  categoryTone: 'navy' | 'teal' | 'amber';
  postedLabel: string;
  title: string;
  summary: string;
}
