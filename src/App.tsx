/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import AssignmentFormModal from './components/AssignmentFormModal';
import AssignmentsView from './components/AssignmentsView';
import AuthScreen from './components/AuthScreen';
import DashboardView from './components/DashboardView';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import Sidebar from './components/Sidebar';
import StatusBanner from './components/StatusBanner';
import type {
  ActivePage,
  Assignment,
  AssignmentFormData,
  AssignmentStatus,
  BannerMessage,
  SessionUser,
  StudentUser,
} from './types/assignment';
import {
  DEMO_STUDENT,
  loadRegisteredUsers,
  loadSessionUser,
  loadUserAssignments,
  saveRegisteredUsers,
  saveSessionUser,
  saveUserAssignments,
} from './utils/storage';

function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [user, setUser] = useState<SessionUser | null>(() => {
    const existingSession = loadSessionUser();
    if (existingSession) return existingSession;

    // Support ?autostart=1 for automated quick-start checks
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        const demoSession: SessionUser = {
          id: DEMO_STUDENT.id,
          fullName: DEMO_STUDENT.fullName,
          email: DEMO_STUDENT.email,
          major: DEMO_STUDENT.major,
        };
        saveSessionUser(demoSession);
        return demoSession;
      }
    }
    return null;
  });

  const [activePage, setActivePage] = useState<ActivePage>('dashboard');
  const [assignments, setAssignments] = useState<Assignment[]>(() =>
    user ? loadUserAssignments(user.id) : []
  );

  const [banner, setBanner] = useState<BannerMessage | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState<Assignment | null>(null);
  const [deletingAssignment, setDeletingAssignment] = useState<Assignment | null>(null);

  useEffect(() => {
    if (user) {
      setAssignments(loadUserAssignments(user.id));
    } else {
      setAssignments([]);
    }
  }, [user]);

  useEffect(() => {
    if (!banner) return;
    const timer = window.setTimeout(() => {
      setBanner(null);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [banner]);

  function showBanner(type: BannerMessage['type'], text: string) {
    setBanner({ id: Date.now(), type, text });
  }

  function persistAssignments(nextList: Assignment[]) {
    setAssignments(nextList);
    if (user) {
      saveUserAssignments(user.id, nextList);
    }
  }

  function handleLogin(email: string, password: string): string | null {
    const users = loadRegisteredUsers();
    const matched = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!matched) {
      return 'Invalid email or password. Please check your credentials and try again.';
    }

    const session: SessionUser = {
      id: matched.id,
      fullName: matched.fullName,
      email: matched.email,
      major: matched.major,
    };
    saveSessionUser(session);
    setUser(session);
    setActivePage('dashboard');
    showBanner('success', `Signed in as ${matched.fullName}.`);
    return null;
  }

  function handleRegister(params: {
    fullName: string;
    email: string;
    password: string;
    major: string;
  }): string | null {
    const users = loadRegisteredUsers();
    const alreadyExists = users.some(
      (u) => u.email.toLowerCase() === params.email.toLowerCase()
    );

    if (alreadyExists) {
      return 'An account with this email already exists. Please sign in instead.';
    }

    const newUser: StudentUser = {
      id: generateId('student'),
      fullName: params.fullName,
      email: params.email,
      password: params.password,
      major: params.major || undefined,
    };

    saveRegisteredUsers([...users, newUser]);

    const session: SessionUser = {
      id: newUser.id,
      fullName: newUser.fullName,
      email: newUser.email,
      major: newUser.major,
    };
    saveSessionUser(session);
    setUser(session);
    setActivePage('dashboard');
    showBanner('success', `Welcome to CampusTask, ${newUser.fullName}! Sample assignments loaded.`);
    return null;
  }

  function handleUseDemo() {
    loadRegisteredUsers();
    const session: SessionUser = {
      id: DEMO_STUDENT.id,
      fullName: DEMO_STUDENT.fullName,
      email: DEMO_STUDENT.email,
      major: DEMO_STUDENT.major,
    };
    saveSessionUser(session);
    setUser(session);
    setActivePage('dashboard');
    showBanner('success', `Signed in to demo account (${DEMO_STUDENT.fullName}).`);
  }

  function handleLogout() {
    saveSessionUser(null);
    setUser(null);
    setBanner(null);
    setIsFormOpen(false);
    setEditingAssignment(null);
    setDeletingAssignment(null);
  }

  function handleOpenAddModal() {
    setEditingAssignment(null);
    setIsFormOpen(true);
  }

  function handleOpenEditModal(assignment: Assignment) {
    setEditingAssignment(assignment);
    setIsFormOpen(true);
  }

  function handleSaveAssignment(formData: AssignmentFormData, editingId?: string) {
    if (editingId) {
      const updated = assignments.map((item) =>
        item.id === editingId
          ? {
              ...item,
              ...formData,
            }
          : item
      );
      persistAssignments(updated);
      setIsFormOpen(false);
      setEditingAssignment(null);
      showBanner('success', `Updated "${formData.title}".`);
      return;
    }

    const newAssignment: Assignment = {
      id: generateId('task'),
      ...formData,
      createdAt: new Date().toISOString(),
    };
    persistAssignments([newAssignment, ...assignments]);
    setIsFormOpen(false);
    showBanner('success', `Added "${formData.title}" to your assignments.`);
  }

  function handleToggleComplete(id: string) {
    const target = assignments.find((a) => a.id === id);
    if (!target) return;

    const nextStatus: AssignmentStatus =
      target.status === 'Completed' ? 'In Progress' : 'Completed';
    const updated = assignments.map((item) =>
      item.id === id ? { ...item, status: nextStatus } : item
    );
    persistAssignments(updated);
    showBanner(
      'success',
      nextStatus === 'Completed'
        ? `Marked "${target.title}" as completed.`
        : `Reopened "${target.title}" as In Progress.`
    );
  }

  function handleConfirmDelete(id: string) {
    const target = assignments.find((a) => a.id === id);
    const updated = assignments.filter((item) => item.id !== id);
    persistAssignments(updated);
    setDeletingAssignment(null);
    if (target) {
      showBanner('success', `Deleted "${target.title}".`);
    }
  }

  if (!user) {
    return (
      <AuthScreen
        onLogin={handleLogin}
        onRegister={handleRegister}
        onUseDemo={handleUseDemo}
      />
    );
  }

  const pendingCount = assignments.filter((a) => a.status !== 'Completed').length;
  const userInitials = user.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className="min-h-screen bg-[#f6f8fb] text-slate-900 lg:flex">
      <Sidebar
        user={user}
        activePage={activePage}
        onNavigate={setActivePage}
        onLogout={handleLogout}
        pendingCount={pendingCount}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Desktop Top Workspace Bar matching reference portal */}
        <header className="hidden h-16 items-center justify-between border-b border-slate-200/80 bg-white px-8 lg:flex">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium">
            <span className="text-slate-400">Academic Portal</span>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span className="font-semibold text-slate-800">
              {activePage === 'dashboard' ? 'Dashboard' : 'Assignments'}
            </span>
          </nav>

          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0f294a] text-xs font-bold text-white"
            >
              {userInitials || 'ST'}
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-slate-900">{user.fullName}</p>
              <p className="text-xs text-slate-500">{user.major || user.email}</p>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-6xl">
            <StatusBanner banner={banner} onDismiss={() => setBanner(null)} />

            {activePage === 'dashboard' ? (
              <DashboardView
                user={user}
                assignments={assignments}
                onNavigate={setActivePage}
                onAddAssignment={handleOpenAddModal}
                onToggleComplete={handleToggleComplete}
                onEditAssignment={handleOpenEditModal}
              />
            ) : (
              <AssignmentsView
                assignments={assignments}
                onAddAssignment={handleOpenAddModal}
                onEditAssignment={handleOpenEditModal}
                onRequestDelete={setDeletingAssignment}
                onToggleComplete={handleToggleComplete}
              />
            )}
          </div>
        </main>
      </div>

      <AssignmentFormModal
        isOpen={isFormOpen}
        editingAssignment={editingAssignment}
        onClose={() => {
          setIsFormOpen(false);
          setEditingAssignment(null);
        }}
        onSave={handleSaveAssignment}
      />

      <DeleteConfirmModal
        assignment={deletingAssignment}
        onCancel={() => setDeletingAssignment(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
