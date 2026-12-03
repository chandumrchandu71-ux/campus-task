import {
  AlertTriangle,
  ArrowRight,
  BellRing,
  BookOpen,
  Calendar,
  CalendarClock,
  CheckCircle2,
  Circle,
  Clock3,
  Flame,
  FolderKanban,
  GraduationCap,
  MapPin,
  Plus,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { CAMPUS_ANNOUNCEMENTS, CAMPUS_SCHEDULE_ITEMS } from '../data/sampleAssignments';
import type {
  ActivePage,
  Assignment,
  AssignmentFilterPreset,
  SessionUser,
} from '../types/assignment';
import {
  calculateAssignmentStats,
  formatDeadlineLabel,
  formatReadableDate,
  getDashboardInsights,
  getDayDifference,
  getUpcomingDeadlines,
} from '../utils/assignmentLogic';

interface DashboardViewProps {
  user: SessionUser;
  assignments: Assignment[];
  onNavigate: (page: ActivePage, preset?: AssignmentFilterPreset) => void;
  onAddAssignment: () => void;
  onToggleComplete: (id: string) => void;
  onEditAssignment: (assignment: Assignment) => void;
}

type DeadlineTab = 'all' | 'soon' | 'high';

export default function DashboardView({
  user,
  assignments,
  onNavigate,
  onAddAssignment,
  onToggleComplete,
  onEditAssignment,
}: DashboardViewProps) {
  const [deadlineTab, setDeadlineTab] = useState<DeadlineTab>('all');

  const stats = calculateAssignmentStats(assignments);
  const insights = getDashboardInsights(assignments);
  const allUpcoming = getUpcomingDeadlines(assignments, assignments.length || 5);
  const nextUpcoming = allUpcoming[0] ?? null;
  const firstName = user.fullName.split(' ')[0] || user.fullName;

  const filteredUpcoming = allUpcoming
    .filter((item) => {
      if (deadlineTab === 'high') return item.priority === 'High';
      if (deadlineTab === 'soon') return getDayDifference(item.dueDate) <= 3;
      return true;
    })
    .slice(0, 5);

  const todayText = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const nextClass =
    CAMPUS_SCHEDULE_ITEMS.find((item) => item.isUpNext) ?? CAMPUS_SCHEDULE_ITEMS[0];

  return (
    <div className="space-y-6">
      {/* Page Header & Quick Context */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {user.major && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-600">
                <GraduationCap className="h-3.5 w-3.5 text-[#0f294a]" aria-hidden="true" />
                <span>{user.major}</span>
              </span>
            )}
            {insights.overdueCount > 0 ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                <span>
                  {insights.overdueCount} overdue {insights.overdueCount === 1 ? 'task' : 'tasks'}
                </span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>On track this week</span>
              </span>
            )}
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px] [text-wrap:balance]">
            Welcome back, {firstName}!
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here is your academic overview for {todayText}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('assignments', { status: 'All' })}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap"
          >
            <span>All Assignments</span>
            <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onAddAssignment}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f294a] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#173a66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294a] whitespace-nowrap"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Assignment</span>
          </button>
        </div>
      </div>

      {/* 4 Primary Assignment KPI Summary Cards */}
      <section
        aria-label="Assignment summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <button
          type="button"
          onClick={() => onNavigate('assignments', { status: 'All' })}
          className="campus-card campus-card-interactive group rounded-2xl p-5 text-left"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-slate-600">Total Assignments</p>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#0f294a] transition-colors group-hover:bg-[#0f294a] group-hover:text-white">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p
            data-testid="stat-total"
            className="font-mono-num mt-3 text-3xl font-bold text-slate-900"
          >
            {stats.total}
          </p>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
            <span>
              Across {insights.activeSubjectsCount}{' '}
              {insights.activeSubjectsCount === 1 ? 'subject' : 'subjects'}
            </span>
            <ArrowRight
              className="h-3.5 w-3.5 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0f294a]"
              aria-hidden="true"
            />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('assignments', { status: 'Not Started' })}
          className="campus-card campus-card-interactive group rounded-2xl p-5 text-left"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-slate-600">Not Started</p>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition-colors group-hover:bg-amber-500 group-hover:text-white">
              <Clock3 className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p
            data-testid="stat-pending"
            className="font-mono-num mt-3 text-3xl font-bold text-slate-900"
          >
            {stats.pending}
          </p>
          <div className="mt-2 flex items-center justify-between gap-2 text-xs text-slate-500">
            <span className="truncate">
              {nextUpcoming
                ? `Next due ${formatReadableDate(nextUpcoming.dueDate)}`
                : 'No pending due dates'}
            </span>
            <ArrowRight
              className="h-3.5 w-3.5 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-600"
              aria-hidden="true"
            />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('assignments', { status: 'In Progress' })}
          className="campus-card campus-card-interactive group rounded-2xl p-5 text-left"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-slate-600">In Progress</p>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition-colors group-hover:bg-teal-600 group-hover:text-white">
              <FolderKanban className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p
            data-testid="stat-in-progress"
            className="font-mono-num mt-3 text-3xl font-bold text-slate-900"
          >
            {stats.inProgress}
          </p>
          <div className="mt-2 flex items-center justify-between text-xs">
            <span className="font-medium text-teal-700">
              {insights.highPriorityOpenCount > 0
                ? `${insights.highPriorityOpenCount} high-priority open`
                : 'Active coursework'}
            </span>
            <ArrowRight
              className="h-3.5 w-3.5 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-teal-600"
              aria-hidden="true"
            />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('assignments', { status: 'Completed' })}
          className="campus-card campus-card-interactive group rounded-2xl p-5 text-left"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-slate-600">Completed</p>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700 transition-colors group-hover:bg-sky-600 group-hover:text-white">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p
            data-testid="stat-completed"
            className="font-mono-num mt-3 text-3xl font-bold text-slate-900"
          >
            {stats.completed}
          </p>
          <div className="mt-2.5 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>
                <span className="font-mono-num font-semibold text-slate-700">
                  {insights.completionRate}%
                </span>{' '}
                completion rate
              </span>
              <ArrowRight
                className="h-3.5 w-3.5 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-sky-600"
                aria-hidden="true"
              />
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-sky-600 transition-all duration-300"
                style={{ width: `${insights.completionRate}%` }}
              />
            </div>
          </div>
        </button>
      </section>

      {/* Attractive Campus Information Summary Cards */}
      <section
        aria-label="Important campus information"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {/* Campus Card 1: Urgent Deadlines */}
        <div className="campus-card rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <Flame className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
              Due This Week
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                insights.overdueCount > 0
                  ? 'bg-red-50 text-red-700'
                  : insights.dueSoonCount > 0
                  ? 'bg-amber-50 text-amber-700'
                  : 'bg-teal-50 text-teal-700'
              }`}
            >
              {insights.overdueCount > 0
                ? `${insights.overdueCount} Overdue`
                : insights.dueSoonCount > 0
                ? `${insights.dueSoonCount} Due Soon`
                : 'Clear'}
            </span>
          </div>
          <p className="font-mono-num mt-2.5 text-2xl font-bold text-slate-900">
            {insights.dueThisWeekCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Assignments due within the next 7 days
          </p>
        </div>

        {/* Campus Card 2: Next Class / Session */}
        <div className="campus-card rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
              Next Class
            </span>
            <span className="rounded-full bg-teal-50 px-2 py-0.5 text-[11px] font-semibold text-teal-700">
              {nextClass.courseCode}
            </span>
          </div>
          <p className="mt-2.5 truncate text-sm font-bold text-slate-900">
            {nextClass.courseName}
          </p>
          <p className="mt-1 truncate text-xs text-slate-500">
            {nextClass.timeRange} · {nextClass.location}
          </p>
        </div>

        {/* Campus Card 3: Active Courses */}
        <div className="campus-card rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <GraduationCap className="h-3.5 w-3.5 text-[#0f294a]" aria-hidden="true" />
              Enrolled Subjects
            </span>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
              Fall 2026
            </span>
          </div>
          <p className="font-mono-num mt-2.5 text-2xl font-bold text-slate-900">
            {insights.activeSubjectsCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {stats.pending + stats.inProgress} active tasks remaining across courses
          </p>
        </div>

        {/* Campus Card 4: Academic Calendar Milestone */}
        <div className="campus-card rounded-2xl bg-gradient-to-br from-[#0f294a] to-[#173a66] p-4 text-white sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-teal-200">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              Academic Term
            </span>
            <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold text-white">
              Week 12 / 16
            </span>
          </div>
          <p className="mt-2.5 text-sm font-bold text-white">Spring Registration Dec 10</p>
          <p className="mt-1 text-xs text-slate-200">
            Finals begin Dec 14 · Check advising holds
          </p>
        </div>
      </section>

      {/* Main Bento Grid: Left (Upcoming Deadlines + Announcements) | Right (Spotlight + Course Progress + Campus Schedule) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column (7 cols on lg, 8 cols on xl) */}
        <div className="space-y-6 lg:col-span-7 xl:col-span-8">
          {/* Upcoming Deadlines */}
          <section
            aria-labelledby="upcoming-deadlines-heading"
            className="campus-card rounded-2xl p-5 sm:p-6"
          >
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0f294a]">
                  <CalendarClock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2
                    id="upcoming-deadlines-heading"
                    className="truncate text-base font-bold text-slate-900"
                  >
                    Upcoming Deadlines
                  </h2>
                  <p className="text-xs text-slate-500">
                    Click circle to complete or title to edit
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="tablist"
                  aria-label="Filter upcoming deadlines"
                  className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs"
                >
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'soon', label: 'Due Soon' },
                      { id: 'high', label: 'High Priority' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={deadlineTab === tab.id}
                      onClick={() => setDeadlineTab(tab.id)}
                      className={`rounded-md px-2.5 py-1 font-medium transition-colors whitespace-nowrap ${
                        deadlineTab === tab.id
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('assignments', { status: 'All' })}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800 hover:underline whitespace-nowrap shrink-0"
                >
                  <span>View all</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {assignments.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 px-6 py-12 text-center">
                <p className="text-base font-semibold text-slate-900">No assignments added yet</p>
                <p className="mt-1 text-sm text-slate-600">
                  Create your first assignment to start tracking upcoming deadlines.
                </p>
                <button
                  type="button"
                  onClick={onAddAssignment}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#0f294a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173a66]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add Your First Assignment</span>
                </button>
              </div>
            ) : allUpcoming.length === 0 ? (
              <div className="rounded-xl border border-teal-200/70 bg-teal-50/40 px-6 py-12 text-center">
                <CheckCircle2 className="mx-auto h-8 w-8 text-teal-600" aria-hidden="true" />
                <p className="mt-2 text-base font-semibold text-slate-900">All caught up!</p>
                <p className="mt-1 text-sm text-slate-600">
                  Every assignment on your list is marked as completed.
                </p>
              </div>
            ) : filteredUpcoming.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 px-6 py-10 text-center">
                <p className="text-sm font-semibold text-slate-800">
                  No assignments match this quick filter
                </p>
                <button
                  type="button"
                  onClick={() => setDeadlineTab('all')}
                  className="mt-2 text-xs font-semibold text-teal-700 hover:underline"
                >
                  Show all upcoming deadlines
                </button>
              </div>
            ) : (
              <ul className="space-y-3">
                {filteredUpcoming.map((item) => {
                  const deadlineInfo = formatDeadlineLabel(item.dueDate, item.status);
                  const urgencyBadge =
                    deadlineInfo.urgency === 'overdue'
                      ? 'bg-red-50 text-red-700 border-red-200/80'
                      : deadlineInfo.urgency === 'soon'
                      ? 'bg-amber-50 text-amber-800 border-amber-200/80'
                      : 'bg-slate-50 text-slate-600 border-slate-200/80';

                  const priorityPill =
                    item.priority === 'High'
                      ? 'bg-red-50 text-red-700'
                      : item.priority === 'Medium'
                      ? 'bg-amber-50 text-amber-700'
                      : 'bg-slate-100 text-slate-600';

                  return (
                    <li
                      key={item.id}
                      className="flex flex-col gap-3 rounded-xl border border-slate-200/85 bg-white p-4 transition-all hover:border-slate-300 hover:bg-slate-50/40 sm:flex-row sm:items-start sm:justify-between"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <button
                          type="button"
                          onClick={() => onToggleComplete(item.id)}
                          aria-label={`Mark '${item.title}' as completed`}
                          className="mt-0.5 rounded-full p-0.5 text-slate-400 transition-colors hover:text-teal-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294a] shrink-0"
                        >
                          <Circle className="h-5 w-5" aria-hidden="true" />
                        </button>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                            <span className="rounded-md bg-[#0f294a]/10 px-2 py-0.5 font-semibold text-[#0f294a]">
                              {item.subject}
                            </span>
                            <span className={`rounded-md px-2 py-0.5 font-semibold ${priorityPill}`}>
                              {item.priority}
                            </span>
                            <span className="text-slate-500 font-medium">{item.status}</span>
                          </div>

                          <button
                            type="button"
                            onClick={() => onEditAssignment(item)}
                            className="mt-1.5 block text-left text-sm font-bold text-slate-900 hover:text-[#0f294a] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294a]"
                          >
                            {item.title}
                          </button>

                          {item.description && (
                            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3 pl-8 sm:flex-col sm:items-end sm:pl-0 sm:text-right shrink-0">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${urgencyBadge}`}
                        >
                          {deadlineInfo.label}
                        </span>
                        <span className="font-mono-num text-xs text-slate-400">
                          {formatReadableDate(item.dueDate)}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          {/* Campus Announcements & Notices */}
          <section
            aria-labelledby="campus-announcements-heading"
            className="campus-card rounded-2xl p-5 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                  <BellRing className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id="campus-announcements-heading"
                    className="text-base font-bold text-slate-900"
                  >
                    Campus Announcements
                  </h2>
                  <p className="text-xs text-slate-500">
                    Important updates from departments & registrar
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                {CAMPUS_ANNOUNCEMENTS.length} Notices
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {CAMPUS_ANNOUNCEMENTS.map((notice) => {
                const badgeStyle =
                  notice.categoryTone === 'teal'
                    ? 'bg-teal-50 text-teal-800'
                    : notice.categoryTone === 'amber'
                    ? 'bg-amber-50 text-amber-800'
                    : 'bg-slate-100 text-[#0f294a]';

                return (
                  <article key={notice.id} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeStyle}`}
                      >
                        {notice.category}
                      </span>
                      <span className="text-xs text-slate-400">{notice.postedLabel}</span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold text-slate-900">{notice.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{notice.summary}</p>
                  </article>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Column (5 cols on lg, 4 cols on xl) */}
        <div className="space-y-6 lg:col-span-5 xl:col-span-4">
          {/* Course Progress & Up Next Spotlight */}
          <section
            aria-labelledby="course-progress-heading"
            className="campus-card rounded-2xl p-5 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock3 className="h-4 w-4 text-[#0f294a]" aria-hidden="true" />
                <h2 id="course-progress-heading" className="text-base font-bold text-slate-900">
                  Priority & Courses
                </h2>
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                {insights.completionRate}% Done
              </span>
            </div>

            {/* Signature Mint-Teal "Up Next" highlight box */}
            {nextUpcoming && (
              <div className="mb-4 rounded-xl border border-teal-300/80 bg-teal-50/75 p-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono-num font-semibold text-teal-900">
                    {formatReadableDate(nextUpcoming.dueDate)}
                  </span>
                  <span className="rounded-full bg-teal-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                    Up Next
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onEditAssignment(nextUpcoming)}
                  className="mt-2 block text-left text-sm font-bold text-slate-900 hover:underline"
                >
                  {nextUpcoming.title}
                </button>
                <p className="mt-0.5 text-xs text-slate-600">
                  {nextUpcoming.subject} · {nextUpcoming.priority} Priority
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleComplete(nextUpcoming.id)}
                    className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-teal-800"
                  >
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    <span>Mark Done</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onEditAssignment(nextUpcoming)}
                    className="rounded-lg border border-teal-300 bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-teal-900 transition-colors hover:bg-white"
                  >
                    Details
                  </button>
                </div>
              </div>
            )}

            {insights.subjectSummaries.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-500">
                Subjects will appear here once you add assignments.
              </div>
            ) : (
              <ul className="space-y-2.5">
                {insights.subjectSummaries.map((entry) => (
                  <li key={entry.subject}>
                    <button
                      type="button"
                      onClick={() => onNavigate('assignments', { subject: entry.subject })}
                      className="w-full rounded-xl border border-slate-200/80 bg-slate-50/50 px-3.5 py-3 text-left transition-colors hover:border-slate-300 hover:bg-slate-100/60"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="truncate font-semibold text-slate-900">
                          {entry.subject}
                        </span>
                        <span className="font-mono-num text-slate-500 shrink-0">
                          {entry.completed}/{entry.total} done
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                        <div
                          className="h-full rounded-full bg-teal-600 transition-all duration-300"
                          style={{ width: `${entry.percent}%` }}
                        />
                      </div>
                      {entry.highPriorityOpen > 0 && (
                        <p className="mt-1.5 text-[11px] font-medium text-amber-700">
                          {entry.highPriorityOpen} high-priority remaining
                        </p>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Today's Campus Schedule */}
          <section
            aria-labelledby="campus-schedule-heading"
            className="campus-card rounded-2xl p-5 sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#0f294a]" aria-hidden="true" />
                <h2 id="campus-schedule-heading" className="text-base font-bold text-slate-900">
                  Upcoming Classes
                </h2>
              </div>
              <span className="text-xs font-medium text-slate-400">Schedule</span>
            </div>

            <ul className="space-y-2.5">
              {CAMPUS_SCHEDULE_ITEMS.map((session) => (
                <li
                  key={session.id}
                  className={`rounded-xl border p-3.5 ${
                    session.isUpNext
                      ? 'border-teal-300/80 bg-teal-50/60'
                      : 'border-slate-200/80 bg-slate-50/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span
                      className={`font-mono-num font-semibold ${
                        session.isUpNext ? 'text-teal-800' : 'text-slate-500'
                      }`}
                    >
                      {session.dayLabel} · {session.timeRange}
                    </span>
                    {session.isUpNext && (
                      <span className="rounded-full bg-teal-600 px-2 py-0.5 text-[10px] font-bold text-white">
                        Up Next
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {session.courseCode} · {session.courseName}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {session.location} · {session.instructor}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
