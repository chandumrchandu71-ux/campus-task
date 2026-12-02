import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Circle,
  Clock3,
  FolderKanban,
  Plus,
} from 'lucide-react';
import type { ActivePage, Assignment, SessionUser } from '../types/assignment';
import {
  calculateAssignmentStats,
  formatDeadlineLabel,
  formatReadableDate,
  getUniqueSubjects,
  getUpcomingDeadlines,
} from '../utils/assignmentLogic';

interface DashboardViewProps {
  user: SessionUser;
  assignments: Assignment[];
  onNavigate: (page: ActivePage) => void;
  onAddAssignment: () => void;
  onToggleComplete: (id: string) => void;
  onEditAssignment: (assignment: Assignment) => void;
}

export default function DashboardView({
  user,
  assignments,
  onNavigate,
  onAddAssignment,
  onToggleComplete,
  onEditAssignment,
}: DashboardViewProps) {
  const stats = calculateAssignmentStats(assignments);
  const upcomingDeadlines = getUpcomingDeadlines(assignments, 5);
  const subjects = getUniqueSubjects(assignments);
  const firstName = user.fullName.split(' ')[0] || user.fullName;

  const todayText = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const completionRate =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const nextUpcoming = upcomingDeadlines[0] ?? null;

  const subjectSummaries = subjects.map((subject) => {
    const items = assignments.filter((a) => a.subject === subject);
    const done = items.filter((a) => a.status === 'Completed').length;
    const percent = items.length > 0 ? Math.round((done / items.length) * 100) : 0;
    return {
      subject,
      total: items.length,
      completed: done,
      percent,
    };
  });

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[26px] [text-wrap:balance]">
            Welcome back, {firstName}!
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here is your academic overview for {todayText}.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddAssignment}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0f294a] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#173a66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294a] whitespace-nowrap shrink-0"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Assignment</span>
        </button>
      </div>

      {/* 4 Summary Metric Cards (matching reference card anatomy) */}
      <section aria-label="Assignment summary" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200/90 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-slate-600 whitespace-nowrap">Total Assignments</p>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0f294a]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p
            data-testid="stat-total"
            className="font-mono-num mt-3 text-3xl font-bold text-slate-900"
          >
            {stats.total}
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            Across {subjects.length} {subjects.length === 1 ? 'subject' : 'subjects'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/90 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-slate-600 whitespace-nowrap">Not Started</p>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <Clock3 className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p
            data-testid="stat-pending"
            className="font-mono-num mt-3 text-3xl font-bold text-slate-900"
          >
            {stats.pending}
          </p>
          <p className="mt-1.5 truncate text-xs text-slate-500">
            {nextUpcoming
              ? `Next due ${formatReadableDate(nextUpcoming.dueDate)}`
              : 'No pending due dates'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/90 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-slate-600 whitespace-nowrap">In Progress</p>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
              <FolderKanban className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p
            data-testid="stat-in-progress"
            className="font-mono-num mt-3 text-3xl font-bold text-slate-900"
          >
            {stats.inProgress}
          </p>
          <p className="mt-1.5 text-xs font-medium text-teal-700">Active coursework</p>
        </div>

        <div className="rounded-xl border border-slate-200/90 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-slate-600 whitespace-nowrap">Completed</p>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
          <p
            data-testid="stat-completed"
            className="font-mono-num mt-3 text-3xl font-bold text-slate-900"
          >
            {stats.completed}
          </p>
          <p className="mt-1.5 text-xs text-slate-500">
            <span className="font-mono-num">{completionRate}%</span> completion rate
          </p>
        </div>
      </section>

      {/* Main Content Grid: Upcoming Deadlines + Priority & Course Progress */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Upcoming Deadlines (8 cols) */}
        <section
          aria-labelledby="upcoming-deadlines-heading"
          className="lg:col-span-8 rounded-xl border border-slate-200/90 bg-white p-5 sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <CalendarClock className="h-4 w-4 shrink-0 text-[#0f294a]" aria-hidden="true" />
              <h2
                id="upcoming-deadlines-heading"
                className="truncate text-base font-bold text-slate-900"
              >
                Upcoming Deadlines
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('assignments')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800 hover:underline whitespace-nowrap shrink-0"
            >
              <span>View all</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {assignments.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-200 px-6 py-12 text-center">
              <p className="text-base font-semibold text-slate-900">No assignments added yet</p>
              <p className="mt-1 text-sm text-slate-600">
                Create your first assignment to start tracking upcoming deadlines.
              </p>
              <button
                type="button"
                onClick={onAddAssignment}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0f294a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173a66]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Add Your First Assignment</span>
              </button>
            </div>
          ) : upcomingDeadlines.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-teal-50/40 px-6 py-12 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-teal-600" aria-hidden="true" />
              <p className="mt-2 text-base font-semibold text-slate-900">All caught up!</p>
              <p className="mt-1 text-sm text-slate-600">
                Every assignment on your list is marked as completed.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {upcomingDeadlines.map((item) => {
                const deadlineInfo = formatDeadlineLabel(item.dueDate, item.status);
                const urgencyColor =
                  deadlineInfo.urgency === 'overdue'
                    ? 'text-red-600 font-semibold'
                    : deadlineInfo.urgency === 'soon'
                    ? 'text-amber-700 font-semibold'
                    : 'text-slate-500';

                return (
                  <li
                    key={item.id}
                    className="flex flex-col gap-3 rounded-lg border border-slate-200/90 bg-white p-4 transition-colors hover:border-slate-300 sm:flex-row sm:items-start sm:justify-between"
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
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-[#0f294a]">{item.subject}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.priority} Priority</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.status}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onEditAssignment(item)}
                          className="mt-1 text-left text-sm font-bold text-slate-900 hover:text-[#0f294a] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294a]"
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

                    <div className="flex items-center justify-between gap-4 pl-8 sm:pl-0 sm:text-right shrink-0">
                      <div>
                        <p className={`text-xs ${urgencyColor}`}>{deadlineInfo.label}</p>
                        <p className="font-mono-num mt-0.5 text-xs text-slate-400">
                          {formatReadableDate(item.dueDate)}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Right Panel: Up Next Highlight + Course Progress (4 cols) */}
        <section
          aria-labelledby="course-progress-heading"
          className="lg:col-span-4 rounded-xl border border-slate-200/90 bg-white p-5 sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-[#0f294a]" aria-hidden="true" />
              <h2 id="course-progress-heading" className="text-base font-bold text-slate-900">
                Priority & Courses
              </h2>
            </div>
            <span className="text-xs font-medium text-slate-400">Semester</span>
          </div>

          {/* Signature Mint-Teal "Up Next" highlight box */}
          {nextUpcoming && (
            <div className="mb-4 rounded-lg border border-teal-300/80 bg-teal-50/70 p-4">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono-num font-semibold text-teal-800">
                  {formatReadableDate(nextUpcoming.dueDate)}
                </span>
                <span className="font-semibold text-teal-700">Up Next</span>
              </div>
              <button
                type="button"
                onClick={() => onEditAssignment(nextUpcoming)}
                className="mt-1.5 block text-left text-sm font-bold text-slate-900 hover:underline"
              >
                {nextUpcoming.title}
              </button>
              <p className="mt-0.5 text-xs text-slate-600">
                {nextUpcoming.subject} · {nextUpcoming.priority} Priority
              </p>
            </div>
          )}

          {subjectSummaries.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-500">
              Subjects will appear here once you add assignments.
            </div>
          ) : (
            <ul className="space-y-3">
              {subjectSummaries.map((entry) => (
                <li
                  key={entry.subject}
                  className="rounded-lg border border-slate-200/80 bg-slate-50/50 px-3.5 py-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="truncate font-semibold text-slate-900">{entry.subject}</span>
                    <span className="font-mono-num text-slate-500 shrink-0">
                      {entry.completed}/{entry.total} done
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                    <div
                      className="h-full rounded-full bg-teal-600 transition-all duration-200"
                      style={{ width: `${entry.percent}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
