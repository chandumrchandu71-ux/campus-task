import type {
  Assignment,
  CampusAnnouncement,
  CampusScheduleItem,
} from '../types/assignment';

function offsetDate(daysFromToday: number, baseDate: Date = new Date()): string {
  const date = new Date(baseDate);
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + daysFromToday);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createSampleAssignments(baseDate: Date = new Date()): Assignment[] {
  const nowIso = baseDate.toISOString();

  return [
    {
      id: 'sample-1',
      title: 'Binary Search Tree Lab Report',
      subject: 'Data Structures',
      description:
        'Implement insertion, deletion, and in-order traversal in TypeScript and include time-complexity analysis for balanced vs. skewed trees.',
      dueDate: offsetDate(1, baseDate),
      priority: 'High',
      status: 'In Progress',
      createdAt: nowIso,
    },
    {
      id: 'sample-2',
      title: 'Database Normalization Worksheet',
      subject: 'Database Systems',
      description:
        'Convert the university course registration schema from 1NF through BCNF and submit the entity-relationship diagram.',
      dueDate: offsetDate(3, baseDate),
      priority: 'Medium',
      status: 'Not Started',
      createdAt: nowIso,
    },
    {
      id: 'sample-3',
      title: 'Linear Algebra Problem Set 5',
      subject: 'Mathematics',
      description:
        'Complete exercises 1 through 14 covering eigenvalues, eigenvectors, and matrix diagonalization.',
      dueDate: offsetDate(5, baseDate),
      priority: 'Medium',
      status: 'In Progress',
      createdAt: nowIso,
    },
    {
      id: 'sample-4',
      title: 'Software Requirements Specification Draft',
      subject: 'Software Engineering',
      description:
        'Draft functional and non-functional requirements, user stories, and acceptance criteria for the semester team project.',
      dueDate: offsetDate(8, baseDate),
      priority: 'High',
      status: 'Not Started',
      createdAt: nowIso,
    },
    {
      id: 'sample-5',
      title: 'Technical Writing Reflection Essay',
      subject: 'Communication Skills',
      description:
        'Write a 750-word critique of two peer-reviewed API documentation samples focusing on clarity and structure.',
      dueDate: offsetDate(-2, baseDate),
      priority: 'Low',
      status: 'Completed',
      createdAt: nowIso,
    },
    {
      id: 'sample-6',
      title: 'CPU Scheduling Simulation Notes',
      subject: 'Operating Systems',
      description:
        'Compare First-Come First-Served, Shortest Job First, and Round Robin turnaround times on the sample process table.',
      dueDate: offsetDate(2, baseDate),
      priority: 'High',
      status: 'Not Started',
      createdAt: nowIso,
    },
  ];
}

export const CAMPUS_SCHEDULE_ITEMS: CampusScheduleItem[] = [
  {
    id: 'sched-1',
    dayLabel: 'Today',
    timeRange: '10:00 AM – 11:15 AM',
    courseCode: 'CS 301',
    courseName: 'Data Structures & Algorithms',
    location: 'Science Hall 302',
    instructor: 'Prof. Elena Vance',
    isUpNext: true,
  },
  {
    id: 'sched-2',
    dayLabel: 'Today',
    timeRange: '01:30 PM – 02:45 PM',
    courseCode: 'MATH 240',
    courseName: 'Linear Algebra',
    location: 'Euler Building 114',
    instructor: 'Dr. Marcus Chen',
  },
  {
    id: 'sched-3',
    dayLabel: 'Today',
    timeRange: '03:30 PM – 04:45 PM',
    courseCode: 'ENG 210',
    courseName: 'Technical Communication',
    location: 'Humanities Wing 208',
    instructor: 'Prof. Sarah Jenkins',
  },
  {
    id: 'sched-4',
    dayLabel: 'Tomorrow',
    timeRange: '09:00 AM – 10:15 AM',
    courseCode: 'CS 340',
    courseName: 'Database Systems',
    location: 'Engineering Lab 105',
    instructor: 'Dr. Priya Patel',
  },
];

export const CAMPUS_ANNOUNCEMENTS: CampusAnnouncement[] = [
  {
    id: 'ann-1',
    category: 'CS 301 · Data Structures',
    categoryTone: 'navy',
    postedLabel: '2 hours ago',
    title: 'Lab 4 Office Hours Extended Through Friday',
    summary:
      'Teaching assistants will hold additional debugging sessions in Engineering Hall Room 204 from 2:00 PM to 5:00 PM ahead of the Binary Search Tree submission.',
  },
  {
    id: 'ann-2',
    category: 'Registrar Office',
    categoryTone: 'teal',
    postedLabel: 'Yesterday',
    title: 'Spring 2027 Course Registration Opens Dec 10',
    summary:
      'Review your degree audit and resolve any advising holds before your priority registration window opens at 8:00 AM.',
  },
  {
    id: 'ann-3',
    category: 'Campus Library',
    categoryTone: 'amber',
    postedLabel: '2 days ago',
    title: 'Finals Prep Extended Quiet Study Hours',
    summary:
      'Main Science Library floors 2 and 3 remain open until midnight with group study pods reservable via student ID.',
  },
];
