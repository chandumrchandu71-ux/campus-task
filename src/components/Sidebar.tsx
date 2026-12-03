import {
  BookOpenCheck,
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ActivePage, SessionUser } from '../types/assignment';

interface SidebarProps {
  user: SessionUser;
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  onLogout: () => void;
  pendingCount: number;
  overdueCount?: number;
  completionRate?: number;
  onAddAssignment?: () => void;
}

export default function Sidebar({
  user,
  activePage,
  onNavigate,
  onLogout,
  pendingCount,
  overdueCount = 0,
  completionRate = 0,
  onAddAssignment,
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  function handleNavClick(page: ActivePage) {
    onNavigate(page);
    setMobileOpen(false);
  }

  const userInitials = user.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  const navItems: Array<{
    id: ActivePage;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }> = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'assignments', label: 'Assignments', icon: ClipboardList, badge: pendingCount },
  ];

  return (
    <>
      {/* Mobile compact header (< md) */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/90 bg-white/95 px-4 py-3 backdrop-blur-sm md:hidden">
        <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0f294a] text-white shadow-xs">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <span className="block text-base font-bold leading-none tracking-tight text-[#0f294a]">
              CampusTask
            </span>
            <span className="mt-0.5 block text-[10px] font-medium text-slate-500">
              Fall Semester 2026
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onAddAssignment && (
            <button
              type="button"
              onClick={onAddAssignment}
              aria-label="Add Assignment"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0f294a] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#173a66]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Tablet top navigation bar (md to < lg) */}
      <header className="sticky top-0 z-30 hidden items-center justify-between gap-4 border-b border-slate-200/90 bg-white/95 px-6 py-3 backdrop-blur-sm md:flex lg:hidden">
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0f294a] text-white">
              <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <span className="block text-base font-bold leading-none tracking-tight text-[#0f294a]">
                CampusTask
              </span>
              <span className="mt-0.5 block text-[10px] font-medium text-slate-400">
                Academic Portal
              </span>
            </div>
          </div>

          <nav aria-label="Tablet navigation" className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-[#0f294a] text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span
                      className={`font-mono-num flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold ${
                        isActive ? 'bg-teal-500 text-white' : 'bg-teal-100 text-teal-800'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {onAddAssignment && (
            <button
              type="button"
              onClick={onAddAssignment}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f294a] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#173a66] whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Task</span>
            </button>
          )}
          <div className="flex items-center gap-2.5 border-l border-slate-200 pl-3">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0f294a] text-xs font-bold text-white"
            >
              {userInitials || 'ST'}
            </span>
            <div className="hidden sm:block leading-tight">
              <p className="max-w-[120px] truncate text-xs font-semibold text-slate-900">
                {user.fullName}
              </p>
              <p className="max-w-[120px] truncate text-[11px] text-slate-500">
                {user.major || user.email}
              </p>
            </div>
            <button
              type="button"
              onClick={onLogout}
              aria-label="Sign Out"
              title="Sign Out"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-down drawer (< md) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] md:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <nav
            aria-label="Mobile navigation"
            className="mt-[61px] border-b border-slate-200 bg-white p-4 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#0f294a] text-white'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    {typeof item.badge === 'number' && item.badge > 0 && (
                      <span className="font-mono-num flex h-5 min-w-5 items-center justify-center rounded-full bg-teal-500 px-1.5 text-[11px] font-semibold text-white">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/80 p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">Semester Progress</span>
                <span className="font-mono-num font-semibold text-teal-700">{completionRate}%</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-teal-600 transition-all duration-300"
                  style={{ width: `${completionRate}%` }}
                />
              </div>
              {overdueCount > 0 && (
                <p className="mt-2 text-[11px] font-medium text-red-600">
                  {overdueCount} overdue {overdueCount === 1 ? 'assignment' : 'assignments'} need attention
                </p>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0f294a] text-xs font-bold text-white"
                >
                  {userInitials || 'ST'}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900">{user.fullName}</p>
                  <p className="truncate text-xs text-slate-500">{user.major || user.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 shrink-0"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </nav>
        </div>
      )}

      {/* Mobile bottom tab bar (< md) */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-slate-200 bg-white/95 px-3 py-2 backdrop-blur-sm md:hidden"
      >
        <button
          type="button"
          onClick={() => handleNavClick('dashboard')}
          aria-current={activePage === 'dashboard' ? 'page' : undefined}
          className={`flex flex-1 flex-col items-center gap-1 rounded-lg py-1 text-[11px] font-semibold transition-colors ${
            activePage === 'dashboard' ? 'text-[#0f294a]' : 'text-slate-500'
          }`}
        >
          <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
          <span>Dashboard</span>
        </button>

        {onAddAssignment && (
          <button
            type="button"
            onClick={onAddAssignment}
            aria-label="Create new assignment"
            className="flex -mt-5 h-11 w-11 items-center justify-center rounded-full bg-[#0f294a] text-white shadow-md ring-4 ring-white transition-transform active:scale-95"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={() => handleNavClick('assignments')}
          aria-current={activePage === 'assignments' ? 'page' : undefined}
          className={`relative flex flex-1 flex-col items-center gap-1 rounded-lg py-1 text-[11px] font-semibold transition-colors ${
            activePage === 'assignments' ? 'text-[#0f294a]' : 'text-slate-500'
          }`}
        >
          <span className="relative">
            <ClipboardList className="h-4 w-4" aria-hidden="true" />
            {pendingCount > 0 && (
              <span className="font-mono-num absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-teal-500 px-1 text-[9px] font-bold text-white">
                {pendingCount}
              </span>
            )}
          </span>
          <span>Assignments</span>
        </button>
      </nav>

      {/* Desktop sticky sidebar (>= lg) */}
      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-slate-200/80 lg:bg-white">
        <div className="flex h-16 items-center gap-2.5 border-b border-slate-200/80 px-5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0f294a] text-white shadow-xs">
            <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <span className="block text-base font-bold leading-tight tracking-tight text-[#0f294a] whitespace-nowrap">
              CampusTask
            </span>
            <span className="block text-[11px] font-medium text-slate-400 whitespace-nowrap">
              Student Portal
            </span>
          </div>
        </div>

        <div className="px-3 pt-4">
          {onAddAssignment && (
            <button
              type="button"
              onClick={onAddAssignment}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 whitespace-nowrap"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>New Assignment</span>
            </button>
          )}
        </div>

        <nav aria-label="Main navigation" className="flex-1 space-y-1.5 px-3 pt-5">
          <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-[#0f294a] text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span
                    aria-label={`${item.badge} pending`}
                    className={`font-mono-num flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold ${
                      isActive ? 'bg-teal-500 text-white' : 'bg-teal-50 text-teal-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="space-y-3 p-4">
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/90 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                <Sparkles className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                Fall Semester 2026
              </span>
              <span className="font-mono-num text-[11px] font-semibold text-teal-700">
                {completionRate}%
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">Week 12 of 16 · Active</p>
            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/90">
              <div
                className="h-full rounded-full bg-teal-600 transition-all duration-300"
                style={{ width: `${completionRate}%` }}
              />
            </div>
            {overdueCount > 0 && (
              <p className="mt-2 text-[11px] font-medium text-red-600">
                {overdueCount} overdue {overdueCount === 1 ? 'task' : 'tasks'}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294a] whitespace-nowrap"
          >
            <LogOut className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
