import test from 'node:test';
import assert from 'node:assert/strict';
import type { Assignment } from '../types/assignment';
import {
  calculateAssignmentStats,
  filterAssignments,
  formatDeadlineLabel,
  getUniqueSubjects,
  getUpcomingDeadlines,
  validateAssignmentForm,
  validateAuthFields,
} from './assignmentLogic';

const sampleList: Assignment[] = [
  {
    id: '1',
    title: 'Binary Tree Lab',
    subject: 'Data Structures',
    description: 'Build BST',
    dueDate: '2026-12-03',
    priority: 'High',
    status: 'Not Started',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: '2',
    title: 'SQL Joins Worksheet',
    subject: 'Database Systems',
    description: 'Complete inner/outer joins',
    dueDate: '2026-12-05',
    priority: 'Medium',
    status: 'In Progress',
    createdAt: '2026-12-01T00:00:00Z',
  },
  {
    id: '3',
    title: 'Matrix Quiz Prep',
    subject: 'Mathematics',
    description: 'Review chapter 4',
    dueDate: '2026-11-30',
    priority: 'Low',
    status: 'Completed',
    createdAt: '2026-12-01T00:00:00Z',
  },
];

test('calculateAssignmentStats counts total, pending, inProgress, and completed accurately', () => {
  const stats = calculateAssignmentStats(sampleList);
  assert.deepEqual(stats, {
    total: 3,
    pending: 1,
    inProgress: 1,
    completed: 1,
  });
});

test('validateAssignmentForm catches missing required fields', () => {
  const errors = validateAssignmentForm({
    title: '   ',
    subject: '',
    description: '',
    dueDate: '',
    priority: 'Medium',
    status: 'Not Started',
  });

  assert.ok(errors.title);
  assert.ok(errors.subject);
  assert.ok(errors.dueDate);

  const noErrors = validateAssignmentForm({
    title: 'Operating Systems Essay',
    subject: 'Operating Systems',
    description: 'Optional notes',
    dueDate: '2026-12-10',
    priority: 'High',
    status: 'In Progress',
  });

  assert.deepEqual(noErrors, {});
});

test('filterAssignments filters by search title, subject, and status', () => {
  const byTitle = filterAssignments(sampleList, {
    searchQuery: 'sql',
    subject: 'All',
    status: 'All',
  });
  assert.equal(byTitle.length, 1);
  assert.equal(byTitle[0].id, '2');

  const bySubjectAndStatus = filterAssignments(sampleList, {
    searchQuery: '',
    subject: 'Data Structures',
    status: 'Not Started',
  });
  assert.equal(bySubjectAndStatus.length, 1);
  assert.equal(bySubjectAndStatus[0].id, '1');
});

test('getUniqueSubjects returns sorted distinct subjects', () => {
  const subjects = getUniqueSubjects(sampleList);
  assert.deepEqual(subjects, ['Data Structures', 'Database Systems', 'Mathematics']);
});

test('getUpcomingDeadlines excludes completed assignments and sorts earliest first', () => {
  const upcoming = getUpcomingDeadlines(sampleList, 5);
  assert.equal(upcoming.length, 2);
  assert.equal(upcoming[0].id, '1');
  assert.equal(upcoming[1].id, '2');
});

test('formatDeadlineLabel computes urgency labels relative to reference date', () => {
  const ref = new Date(2026, 11, 2); // Dec 2, 2026
  assert.equal(formatDeadlineLabel('2026-12-02', 'Not Started', ref).label, 'Due today');
  assert.equal(formatDeadlineLabel('2026-12-03', 'In Progress', ref).label, 'Due tomorrow');
  assert.equal(formatDeadlineLabel('2026-11-30', 'Not Started', ref).urgency, 'overdue');
  assert.equal(formatDeadlineLabel('2026-11-30', 'Completed', ref).label, 'Completed');
});

test('validateAuthFields enforces required registration and login fields', () => {
  const regErrors = validateAuthFields({
    mode: 'register',
    fullName: '',
    email: 'not-an-email',
    password: '123',
  });
  assert.ok(regErrors.fullName);
  assert.ok(regErrors.email);
  assert.ok(regErrors.password);

  const loginOk = validateAuthFields({
    mode: 'login',
    fullName: '',
    email: 'student@campus.edu',
    password: 'secret',
  });
  assert.deepEqual(loginOk, {});
});
