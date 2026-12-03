import type {
  Assignment,
  CampusAnnouncement,
  CampusScheduleItem,
  EducationEntry,
  PortfolioProject,
  PortfolioSectionId,
  SkillItem,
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

export const PORTFOLIO_NAV_SECTIONS: Array<{
  id: PortfolioSectionId;
  label: string;
}> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const PORTFOLIO_PROFILE = {
  name: 'Chandu MR',
  role: 'Engineering Student',
  headline: 'Building reliable software, web applications, and database-driven systems.',
  intro:
    'I am an engineering student focused on strengthening core programming fundamentals and building practical full-stack web applications using modern frontend frameworks, relational databases, and clean version-control workflows.',
  aboutSummary:
    'As an engineering student, I enjoy turning real campus and everyday operational problems into structured, maintainable software. My technical toolkit spans low-level and scripting languages like C and Python, responsive web development with HTML, CSS, JavaScript, and React, and backend data modeling with SQL and Supabase.',
  focusStatement:
    'Currently sharpening software engineering fundamentals, relational database design, and responsive UI architecture.',
  placeholders: {
    location: 'Location — Add your city / campus',
    email: 'Email — Add your preferred email',
    github: 'GitHub — Add your profile link',
    linkedin: 'LinkedIn — Add your profile link',
    resumeFile: 'Chandu_MR_Resume_Placeholder.pdf',
  },
};

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: 'edu-engineering',
    program: 'Bachelor of Engineering / Technology',
    statusLabel: 'Current · Engineering Student',
    institutionPlaceholder: 'Institution Name — Add your college or university',
    timeframePlaceholder: 'Academic Timeline — Add start & expected graduation year',
    description:
      'Pursuing undergraduate engineering studies with hands-on coursework and independent project work across programming, web technologies, and relational database systems.',
    focusAreas: [
      'Programming Fundamentals (C & Python)',
      'Web Development (HTML, CSS, JavaScript, React)',
      'Database Management & SQL',
      'Version Control & Collaborative Workflows (Git & GitHub)',
    ],
  },
];

export const PORTFOLIO_SKILLS: SkillItem[] = [
  {
    name: 'C',
    category: 'Languages',
    summary: 'Structured programming, memory fundamentals, and algorithmic problem solving.',
  },
  {
    name: 'Python',
    category: 'Languages',
    summary: 'Scripting, data handling, and clean problem-solving workflows.',
  },
  {
    name: 'JavaScript',
    category: 'Languages',
    summary: 'Interactive client-side logic, DOM state, and modern ES6+ patterns.',
  },
  {
    name: 'HTML',
    category: 'Frontend',
    summary: 'Semantic document structure and accessible web markup.',
  },
  {
    name: 'CSS',
    category: 'Frontend',
    summary: 'Responsive layouts, Flexbox/Grid systems, and dark-theme styling.',
  },
  {
    name: 'React',
    category: 'Frontend',
    summary: 'Component-driven UI architecture, hooks, and responsive state management.',
  },
  {
    name: 'SQL',
    category: 'Backend & Data',
    summary: 'Relational schema design, structured queries, and data integrity.',
  },
  {
    name: 'Supabase',
    category: 'Backend & Data',
    summary: 'Managed Postgres backend, authentication, and structured data persistence.',
  },
  {
    name: 'Git',
    category: 'Tools',
    summary: 'Local branching, commits, history tracking, and code version control.',
  },
  {
    name: 'GitHub',
    category: 'Tools',
    summary: 'Remote repository hosting, collaboration, and project tracking.',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'campus-dashboard',
    title: 'Campus Dashboard',
    category: 'Academic Web Application',
    summary:
      'A responsive student academic dashboard for organizing coursework, tracking assignment priorities, and monitoring upcoming campus deadlines.',
    overview:
      'Designed to bring clarity to student coursework management with summary cards, status tracking, subject progress indicators, and mobile-friendly navigation.',
    highlights: [
      'Interactive assignment summary cards for total, pending, in-progress, and completed tasks.',
      'Search and multi-filter views by subject, status, and priority level.',
      'Responsive navigation tailored for mobile, tablet, and desktop viewports.',
    ],
    techStack: ['React', 'JavaScript', 'HTML', 'CSS', 'Git', 'GitHub'],
  },
  {
    id: 'hostel-management-system',
    title: 'Hostel Management System',
    category: 'Management & Database System',
    summary:
      'A structured management system built to organize hostel room allocations, resident records, and administrative tracking.',
    overview:
      'Focused on simplifying day-to-day hostel operations by replacing manual record-keeping with structured data workflows and clear status visibility.',
    highlights: [
      'Organized resident and room allocation tracking with relational data structure.',
      'Clean record lookup and status updates for room availability and occupancy.',
      'Designed around consistent SQL data modeling and clear user workflows.',
    ],
    techStack: ['SQL', 'Supabase', 'React', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'match-booking',
    title: 'Match Booking',
    category: 'Scheduling & Booking App',
    summary:
      'A match and slot booking application enabling users to browse available match slots and manage reservations cleanly.',
    overview:
      'Built to streamline slot discovery and booking management with clear availability states, responsive layouts, and reliable backend data handling.',
    highlights: [
      'Structured slot listing and booking status flow to avoid scheduling conflicts.',
      'Responsive booking interface designed for quick access on mobile and desktop.',
      'Version-controlled workflow backed by structured database persistence.',
    ],
    techStack: ['React', 'JavaScript', 'Supabase', 'SQL', 'CSS', 'Git'],
  },
];
