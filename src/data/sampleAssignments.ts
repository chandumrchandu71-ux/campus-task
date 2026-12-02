import type { Assignment } from '../types/assignment';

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
