import type { Assignment, AssignmentFormData } from '../types/assignment';

export interface AssignmentStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
}

export interface AssignmentValidationErrors {
  title?: string;
  subject?: string;
  dueDate?: string;
}

export interface AssignmentFilterOptions {
  searchQuery: string;
  subject: string;
  status: string;
  priority?: string;
}

export interface SubjectSummary {
  subject: string;
  total: number;
  completed: number;
  inProgress: number;
  pending: number;
  highPriorityOpen: number;
  percent: number;
}

export interface DashboardInsights {
  overdueCount: number;
  dueThisWeekCount: number;
  dueSoonCount: number;
  highPriorityOpenCount: number;
  completionRate: number;
  activeSubjectsCount: number;
  subjectSummaries: SubjectSummary[];
}

export function calculateAssignmentStats(assignments: Assignment[]): AssignmentStats {
  let pending = 0;
  let inProgress = 0;
  let completed = 0;

  for (const item of assignments) {
    if (item.status === 'Not Started') {
      pending += 1;
    } else if (item.status === 'In Progress') {
      inProgress += 1;
    } else if (item.status === 'Completed') {
      completed += 1;
    }
  }

  return {
    total: assignments.length,
    pending,
    inProgress,
    completed,
  };
}

export function validateAssignmentForm(data: AssignmentFormData): AssignmentValidationErrors {
  const errors: AssignmentValidationErrors = {};

  if (!data.title.trim()) {
    errors.title = 'Please enter an assignment title.';
  } else if (data.title.trim().length < 2) {
    errors.title = 'Title must be at least 2 characters.';
  }

  if (!data.subject.trim()) {
    errors.subject = 'Please enter a subject or course name.';
  }

  if (!data.dueDate.trim()) {
    errors.dueDate = 'Please choose a due date.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(data.dueDate.trim())) {
    errors.dueDate = 'Please enter a valid date (YYYY-MM-DD).';
  }

  return errors;
}

export function filterAssignments(
  assignments: Assignment[],
  options: AssignmentFilterOptions
): Assignment[] {
  const query = options.searchQuery.trim().toLowerCase();

  return assignments.filter((item) => {
    const matchesSearch =
      !query || item.title.toLowerCase().includes(query);

    const matchesSubject =
      options.subject === 'All' || item.subject === options.subject;

    const matchesStatus =
      options.status === 'All' || item.status === options.status;

    const matchesPriority =
      !options.priority || options.priority === 'All' || item.priority === options.priority;

    return matchesSearch && matchesSubject && matchesStatus && matchesPriority;
  });
}

export function getUniqueSubjects(assignments: Assignment[]): string[] {
  const subjects = new Set<string>();
  for (const item of assignments) {
    if (item.subject.trim()) {
      subjects.add(item.subject.trim());
    }
  }
  return Array.from(subjects).sort((a, b) => a.localeCompare(b));
}

export function getUpcomingDeadlines(
  assignments: Assignment[],
  limit: number = 5
): Assignment[] {
  return assignments
    .filter((item) => item.status !== 'Completed')
    .slice()
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, limit);
}

export function getDayDifference(dueDateStr: string, referenceDate: Date = new Date()): number {
  const [year, month, day] = dueDateStr.split('-').map(Number);
  if (!year || !month || !day) {
    return 0;
  }

  const due = new Date(year, month - 1, day);
  const today = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );

  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((due.getTime() - today.getTime()) / msPerDay);
}

export function formatDeadlineLabel(
  dueDateStr: string,
  status: Assignment['status'],
  referenceDate: Date = new Date()
): { label: string; urgency: 'completed' | 'overdue' | 'soon' | 'normal' } {
  if (status === 'Completed') {
    return { label: 'Completed', urgency: 'completed' };
  }

  const diff = getDayDifference(dueDateStr, referenceDate);

  if (diff < 0) {
    const overdueDays = Math.abs(diff);
    return {
      label: overdueDays === 1 ? '1 day overdue' : `${overdueDays} days overdue`,
      urgency: 'overdue',
    };
  }
  if (diff === 0) {
    return { label: 'Due today', urgency: 'soon' };
  }
  if (diff === 1) {
    return { label: 'Due tomorrow', urgency: 'soon' };
  }
  if (diff <= 3) {
    return { label: `Due in ${diff} days`, urgency: 'soon' };
  }
  return { label: `Due in ${diff} days`, urgency: 'normal' };
}

export function formatReadableDate(dueDateStr: string): string {
  const [year, month, day] = dueDateStr.split('-').map(Number);
  if (!year || !month || !day) {
    return dueDateStr;
  }
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function validateAuthFields(params: {
  mode: 'login' | 'register';
  fullName: string;
  email: string;
  password: string;
}): { fullName?: string; email?: string; password?: string } {
  const errors: { fullName?: string; email?: string; password?: string } = {};

  if (params.mode === 'register' && !params.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!params.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(params.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!params.password.trim()) {
    errors.password = 'Please enter your password.';
  } else if (params.mode === 'register' && params.password.trim().length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
}

/**
 * Computes rich campus dashboard metrics and per-subject progress breakdown.
 */
export function getDashboardInsights(
  assignments: Assignment[],
  referenceDate: Date = new Date()
): DashboardInsights {
  const stats = calculateAssignmentStats(assignments);
  const subjects = getUniqueSubjects(assignments);

  let overdueCount = 0;
  let dueThisWeekCount = 0;
  let dueSoonCount = 0;
  let highPriorityOpenCount = 0;

  for (const item of assignments) {
    if (item.status === 'Completed') continue;

    if (item.priority === 'High') {
      highPriorityOpenCount += 1;
    }

    const diff = getDayDifference(item.dueDate, referenceDate);
    if (diff < 0) {
      overdueCount += 1;
    } else if (diff <= 3) {
      dueSoonCount += 1;
      dueThisWeekCount += 1;
    } else if (diff <= 7) {
      dueThisWeekCount += 1;
    }
  }

  const subjectSummaries: SubjectSummary[] = subjects.map((subject) => {
    const items = assignments.filter((a) => a.subject === subject);
    const completed = items.filter((a) => a.status === 'Completed').length;
    const inProgress = items.filter((a) => a.status === 'In Progress').length;
    const pending = items.filter((a) => a.status === 'Not Started').length;
    const highPriorityOpen = items.filter(
      (a) => a.status !== 'Completed' && a.priority === 'High'
    ).length;
    const percent = items.length > 0 ? Math.round((completed / items.length) * 100) : 0;

    return {
      subject,
      total: items.length,
      completed,
      inProgress,
      pending,
      highPriorityOpen,
      percent,
    };
  });

  const completionRate =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return {
    overdueCount,
    dueThisWeekCount,
    dueSoonCount,
    highPriorityOpenCount,
    completionRate,
    activeSubjectsCount: subjects.length,
    subjectSummaries,
  };
}
