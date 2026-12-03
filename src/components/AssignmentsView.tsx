import {
  CheckCircle2,
  Circle,
  Edit3,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Assignment, AssignmentFilterPreset } from '../types/assignment';
import {
  filterAssignments,
  formatDeadlineLabel,
  formatReadableDate,
  getUniqueSubjects,
} from '../utils/assignmentLogic';

interface AssignmentsViewProps {
  assignments: Assignment[];
  initialFilterPreset?: AssignmentFilterPreset | null;
  onAddAssignment: () => void;
  onEditAssignment: (assignment: Assignment) => void;
  onRequestDelete: (assignment: Assignment) => void;
  onToggleComplete: (id: string) => void;
}

export default function AssignmentsView({
  assignments,
  initialFilterPreset,
  onAddAssignment,
  onEditAssignment,
  onRequestDelete,
  onToggleComplete,
}: AssignmentsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState(
    initialFilterPreset?.subject ?? 'All'
  );
  const [selectedStatus, setSelectedStatus] = useState(
    initialFilterPreset?.status ?? 'All'
  );
  const [selectedPriority, setSelectedPriority] = useState(
    initialFilterPreset?.priority ?? 'All'
  );

  useEffect(() => {
    if (!initialFilterPreset) return;
    setSelectedSubject(initialFilterPreset.subject ?? 'All');
    setSelectedStatus(initialFilterPreset.status ?? 'All');
    setSelectedPriority(initialFilterPreset.priority ?? 'All');
    setSearchQuery('');
  }, [initialFilterPreset]);

  const subjects = getUniqueSubjects(assignments);
  const filteredAssignments = filterAssignments(assignments, {
    searchQuery,
    subject: selectedSubject,
    status: selectedStatus,
    priority: selectedPriority,
  }).sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedSubject !== 'All' ||
    selectedStatus !== 'All' ||
    selectedPriority !== 'All';

  function resetFilters() {
    setSearchQuery('');
    setSelectedSubject('All');
    setSelectedStatus('All');
    setSelectedPriority('All');
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]">
            Assignments
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Search, filter, and manage all your course assignments and due dates.
          </p>
        </div>

        <button
          type="button"
          onClick={onAddAssignment}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f294a] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#173a66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294a] whitespace-nowrap shrink-0"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Assignment</span>
        </button>
      </div>

      {/* Quick Status Pills */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Quick status filters">
        {(['All', 'Not Started', 'In Progress', 'Completed'] as const).map((statusOption) => {
          const isSelected = selectedStatus === statusOption;
          const count =
            statusOption === 'All'
              ? assignments.length
              : assignments.filter((a) => a.status === statusOption).length;

          return (
            <button
              key={statusOption}
              type="button"
              onClick={() => setSelectedStatus(statusOption)}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                isSelected
                  ? 'border-[#0f294a] bg-[#0f294a] text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              <span>{statusOption === 'All' ? 'All Tasks' : statusOption}</span>
              <span
                className={`font-mono-num rounded-full px-1.5 py-0.5 text-[11px] ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search & Filter Toolbar */}
      <section
        aria-label="Search and filter assignments"
        className="campus-card rounded-2xl p-4 sm:p-5"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <label htmlFor="search-assignments" className="block text-xs font-medium text-slate-600">
              Search by title
            </label>
            <div className="relative mt-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="search-assignments"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search assignment titles..."
                className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0f294a] focus:outline-none focus:ring-2 focus:ring-[#0f294a]/15"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="filter-subject" className="block text-xs font-medium text-slate-600">
              Filter by subject
            </label>
            <select
              id="filter-subject"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0f294a] focus:outline-none focus:ring-2 focus:ring-[#0f294a]/15"
            >
              <option value="All">All Subjects</option>
              {subjects.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="filter-status" className="block text-xs font-medium text-slate-600">
              Filter by status
            </label>
            <select
              id="filter-status"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0f294a] focus:outline-none focus:ring-2 focus:ring-[#0f294a]/15"
            >
              <option value="All">All Statuses</option>
              <option value="Not Started">Not Started</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="filter-priority" className="block text-xs font-medium text-slate-600">
              Priority
            </label>
            <select
              id="filter-priority"
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#0f294a] focus:outline-none focus:ring-2 focus:ring-[#0f294a]/15"
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div className="flex items-end sm:col-span-2 lg:col-span-1">
            <button
              type="button"
              onClick={resetFilters}
              disabled={!hasActiveFilters}
              aria-label="Reset filters"
              title="Reset filters"
              className="flex h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span className="lg:hidden">Reset Filters</span>
            </button>
          </div>
        </div>
      </section>

      {/* Assignment List or Empty State */}
      {assignments.length === 0 ? (
        <section className="campus-card rounded-2xl px-6 py-14 text-center">
          <h2 className="text-lg font-bold text-slate-900">No assignments yet</h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
            You do not have any saved assignments right now. Add an assignment to keep track of
            your coursework and deadlines.
          </p>
          <button
            type="button"
            onClick={onAddAssignment}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0f294a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#173a66]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add First Assignment</span>
          </button>
        </section>
      ) : filteredAssignments.length === 0 ? (
        <section className="campus-card rounded-2xl px-6 py-14 text-center">
          <h2 className="text-lg font-bold text-slate-900">No matching assignments</h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
            No assignments match your current search or filter settings. Try adjusting them or clear
            your filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            <span>Clear Filters</span>
          </button>
        </section>
      ) : (
        <section aria-label="Assignments list" className="space-y-3" data-testid="assignments-list">
          <p className="text-xs font-medium text-slate-500">
            Showing <span className="font-mono-num text-slate-800">{filteredAssignments.length}</span>{' '}
            of <span className="font-mono-num text-slate-800">{assignments.length}</span>{' '}
            assignments
          </p>

          <div className="campus-card divide-y divide-slate-200/80 overflow-hidden rounded-2xl">
            {filteredAssignments.map((item) => {
              const isCompleted = item.status === 'Completed';
              const deadline = formatDeadlineLabel(item.dueDate, item.status);

              const priorityBadge =
                item.priority === 'High'
                  ? 'bg-red-50 text-red-700'
                  : item.priority === 'Medium'
                  ? 'bg-amber-50 text-amber-700'
                  : 'bg-slate-100 text-slate-600';

              const statusColor =
                item.status === 'Completed'
                  ? 'text-teal-700 font-semibold'
                  : item.status === 'In Progress'
                  ? 'text-[#0f294a] font-semibold'
                  : 'text-slate-700 font-medium';

              const deadlineColor =
                deadline.urgency === 'overdue'
                  ? 'text-red-600 font-semibold'
                  : deadline.urgency === 'soon'
                  ? 'text-amber-700 font-semibold'
                  : 'text-slate-600';

              return (
                <article
                  key={item.id}
                  data-testid="assignment-row"
                  className="flex flex-col gap-4 p-4 transition-colors hover:bg-slate-50/70 sm:p-5 md:flex-row md:items-start md:justify-between"
                >
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => onToggleComplete(item.id)}
                      aria-label={
                        isCompleted
                          ? `Reopen '${item.title}'`
                          : `Mark '${item.title}' as completed`
                      }
                      className={`mt-0.5 shrink-0 rounded-full p-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294a] ${
                        isCompleted
                          ? 'text-teal-600 hover:text-teal-700'
                          : 'text-slate-400 hover:text-teal-600'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Circle className="h-5 w-5" aria-hidden="true" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3
                          className={`text-base font-semibold ${
                            isCompleted ? 'text-slate-500 line-through' : 'text-slate-900'
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-slate-500">
                        <span className="rounded-md bg-[#0f294a]/10 px-2 py-0.5 font-semibold text-[#0f294a]">
                          {item.subject}
                        </span>
                        <span className={`rounded-md px-2 py-0.5 font-semibold ${priorityBadge}`}>
                          {item.priority} Priority
                        </span>
                        <span className={statusColor}>{item.status}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num text-slate-600">
                          Due {formatReadableDate(item.dueDate)}
                        </span>
                        {!isCompleted && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className={deadlineColor}>{deadline.label}</span>
                          </>
                        )}
                      </div>

                      {item.description && (
                        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row Actions */}
                  <div className="flex flex-wrap items-center gap-2 pl-8 md:pl-0 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleComplete(item.id)}
                      aria-label={
                        isCompleted
                          ? `Undo completion for '${item.title}'`
                          : `Complete '${item.title}'`
                      }
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                        isCompleted
                          ? 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          : 'border-teal-200 bg-teal-50 text-teal-800 hover:bg-teal-100'
                      }`}
                    >
                      {isCompleted ? 'Reopen' : 'Mark Completed'}
                    </button>

                    <button
                      type="button"
                      onClick={() => onEditAssignment(item)}
                      aria-label={`Edit '${item.title}'`}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap"
                    >
                      <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onRequestDelete(item)}
                      aria-label={`Delete '${item.title}'`}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-50 whitespace-nowrap"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
