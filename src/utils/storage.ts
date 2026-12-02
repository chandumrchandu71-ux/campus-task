import { createSampleAssignments } from '../data/sampleAssignments';
import type { Assignment, SessionUser, StudentUser } from '../types/assignment';

const USERS_KEY = 'campustask_users';
const SESSION_KEY = 'campustask_session';
const ASSIGNMENTS_PREFIX = 'campustask_assignments_';

export const DEMO_STUDENT: StudentUser = {
  id: 'demo-student',
  fullName: 'Alex Rivera',
  email: 'alex.rivera@campus.edu',
  password: 'password123',
  major: 'B.S. Computer Science',
};

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadRegisteredUsers(): StudentUser[] {
  const users = safeParse<StudentUser[]>(localStorage.getItem(USERS_KEY), []);
  const hasDemo = users.some((u) => u.email.toLowerCase() === DEMO_STUDENT.email);
  if (!hasDemo) {
    const seeded = [DEMO_STUDENT, ...users];
    localStorage.setItem(USERS_KEY, JSON.stringify(seeded));
    return seeded;
  }
  return users;
}

export function saveRegisteredUsers(users: StudentUser[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function loadSessionUser(): SessionUser | null {
  return safeParse<SessionUser | null>(localStorage.getItem(SESSION_KEY), null);
}

export function saveSessionUser(user: SessionUser | null): void {
  if (!user) {
    localStorage.removeItem(SESSION_KEY);
    return;
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function loadUserAssignments(userId: string): Assignment[] {
  const storageKey = `${ASSIGNMENTS_PREFIX}${userId}`;
  const existing = localStorage.getItem(storageKey);
  if (existing === null) {
    const starterAssignments = createSampleAssignments();
    localStorage.setItem(storageKey, JSON.stringify(starterAssignments));
    return starterAssignments;
  }
  return safeParse<Assignment[]>(existing, []);
}

export function saveUserAssignments(userId: string, assignments: Assignment[]): void {
  const storageKey = `${ASSIGNMENTS_PREFIX}${userId}`;
  localStorage.setItem(storageKey, JSON.stringify(assignments));
}
