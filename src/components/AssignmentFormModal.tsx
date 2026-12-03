import { useEffect, useRef, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type {
  Assignment,
  AssignmentFormData,
  AssignmentPriority,
  AssignmentStatus,
} from '../types/assignment';
import { validateAssignmentForm, type AssignmentValidationErrors } from '../utils/assignmentLogic';

interface AssignmentFormModalProps {
  isOpen: boolean;
  editingAssignment: Assignment | null;
  onClose: () => void;
  onSave: (data: AssignmentFormData, editingId?: string) => void;
}

function getDefaultDueDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 3);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function AssignmentFormModal({
  isOpen,
  editingAssignment,
  onClose,
  onSave,
}: AssignmentFormModalProps) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState(getDefaultDueDate());
  const [priority, setPriority] = useState<AssignmentPriority>('Medium');
  const [status, setStatus] = useState<AssignmentStatus>('Not Started');
  const [errors, setErrors] = useState<AssignmentValidationErrors>({});
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    setErrors({});
    if (editingAssignment) {
      setTitle(editingAssignment.title);
      setSubject(editingAssignment.subject);
      setDescription(editingAssignment.description);
      setDueDate(editingAssignment.dueDate);
      setPriority(editingAssignment.priority);
      setStatus(editingAssignment.status);
    } else {
      setTitle('');
      setSubject('');
      setDescription('');
      setDueDate(getDefaultDueDate());
      setPriority('Medium');
      setStatus('Not Started');
    }
  }, [isOpen, editingAssignment]);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onCloseRef.current();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const payload: AssignmentFormData = {
      title: title.trim(),
      subject: subject.trim(),
      description: description.trim(),
      dueDate,
      priority,
      status,
    };

    const validationErrors = validateAssignmentForm(payload);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onSave(payload, editingAssignment?.id);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="assignment-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 id="assignment-modal-title" className="text-lg font-bold text-slate-900">
            {editingAssignment ? 'Edit Assignment' : 'Add New Assignment'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assignment form"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294a]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 px-6 py-5">
          <div>
            <label htmlFor="assignment-title" className="block text-sm font-medium text-slate-700">
              Title <span className="text-red-600">*</span>
            </label>
            <input
              id="assignment-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Algorithms Midterm Project"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0f294a] focus:outline-none focus:ring-2 focus:ring-[#0f294a]/15"
            />
            {errors.title && <p className="mt-1 text-xs font-medium text-red-600">{errors.title}</p>}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="assignment-subject" className="block text-sm font-medium text-slate-700">
                Subject <span className="text-red-600">*</span>
              </label>
              <input
                id="assignment-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Data Structures"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0f294a] focus:outline-none focus:ring-2 focus:ring-[#0f294a]/15"
              />
              {errors.subject && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.subject}</p>
              )}
            </div>

            <div>
              <label htmlFor="assignment-due-date" className="block text-sm font-medium text-slate-700">
                Due Date <span className="text-red-600">*</span>
              </label>
              <input
                id="assignment-due-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="font-mono-num mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#0f294a] focus:outline-none focus:ring-2 focus:ring-[#0f294a]/15"
              />
              {errors.dueDate && (
                <p className="mt-1 text-xs font-medium text-red-600">{errors.dueDate}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="assignment-priority" className="block text-sm font-medium text-slate-700">
                Priority
              </label>
              <select
                id="assignment-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value as AssignmentPriority)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#0f294a] focus:outline-none focus:ring-2 focus:ring-[#0f294a]/15"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div>
              <label htmlFor="assignment-status" className="block text-sm font-medium text-slate-700">
                Status
              </label>
              <select
                id="assignment-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as AssignmentStatus)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#0f294a] focus:outline-none focus:ring-2 focus:ring-[#0f294a]/15"
              >
                <option value="Not Started">Not Started</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="assignment-description" className="block text-sm font-medium text-slate-700">
              Description <span className="text-xs font-normal text-slate-400">(optional)</span>
            </label>
            <textarea
              id="assignment-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add assignment instructions, chapter numbers, or submission notes..."
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0f294a] focus:outline-none focus:ring-2 focus:ring-[#0f294a]/15"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294a]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#0f294a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173a66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294a]"
            >
              {editingAssignment ? 'Save Changes' : 'Save Assignment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
