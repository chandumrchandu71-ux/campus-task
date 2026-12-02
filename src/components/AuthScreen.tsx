import { useState, type FormEvent } from 'react';
import { BookOpenCheck, CalendarClock, CheckSquare, ArrowRight } from 'lucide-react';
import { validateAuthFields } from '../utils/assignmentLogic';
import { DEMO_STUDENT } from '../utils/storage';

interface AuthScreenProps {
  onLogin: (email: string, password: string) => string | null;
  onRegister: (params: {
    fullName: string;
    email: string;
    password: string;
    major: string;
  }) => string | null;
  onUseDemo: () => void;
}

export default function AuthScreen({ onLogin, onRegister, onUseDemo }: AuthScreenProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [major, setMajor] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
  }>({});
  const [authError, setAuthError] = useState<string | null>(null);

  function switchMode(nextMode: 'login' | 'register') {
    setMode(nextMode);
    setFieldErrors({});
    setAuthError(null);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setAuthError(null);

    const errors = validateAuthFields({
      mode,
      fullName,
      email,
      password,
    });
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    if (mode === 'login') {
      const error = onLogin(email.trim(), password);
      if (error) {
        setAuthError(error);
      }
    } else {
      const error = onRegister({
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        major: major.trim(),
      });
      if (error) {
        setAuthError(error);
      }
    }
  }

  return (
    <div className="min-h-screen bg-[#f6f8fb] text-slate-900 flex flex-col">
      {/* Simple top bar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0f294a] text-white">
              <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="text-lg font-bold tracking-tight text-[#0f294a]">CampusTask</span>
          </div>
          <button
            type="button"
            onClick={onUseDemo}
            className="rounded-lg border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-medium text-teal-800 transition-colors hover:bg-teal-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294a]"
          >
            Try Demo Account
          </button>
        </div>
      </header>

      {/* Main split layout */}
      <main className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-10 px-6 py-10 lg:grid-cols-12 lg:py-16">
        {/* Left: Product value & overview */}
        <section className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-teal-700">
              Student Assignment & Deadline Manager
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
              Stay ahead of every college deadline without the stress.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-600">
              Organize coursework by subject, prioritize urgent tasks, and track progress from not
              started to completed—saved right in your browser.
            </p>
          </div>

          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            <div className="flex items-start gap-3.5 p-4">
              <CalendarClock className="mt-0.5 h-5 w-5 shrink-0 text-[#0f294a]" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Upcoming Deadline Focus</h2>
                <p className="mt-0.5 text-sm text-slate-600">
                  Automatically surfaces overdue and approaching due dates on your home dashboard.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 p-4">
              <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Full Coursework Tracking</h2>
                <p className="mt-0.5 text-sm text-slate-600">
                  Add, edit, search, and filter assignments by subject, priority, and completion
                  status.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-teal-200/80 bg-teal-50/70 px-4 py-3 text-sm text-slate-700">
            <span className="font-semibold text-[#0f294a]">Demo student credentials: </span>
            <span className="font-mono-num text-xs text-slate-700">
              {DEMO_STUDENT.email}
            </span>
            <span aria-hidden="true" className="mx-1.5 text-slate-400">
              ·
            </span>
            <span className="font-mono-num text-xs text-slate-700">
              {DEMO_STUDENT.password}
            </span>
          </div>
        </section>

        {/* Right: Login / Registration Card */}
        <section className="lg:col-span-6">
          <div className="mx-auto w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            {/* Segmented Login / Register Switch */}
            <div
              role="tablist"
              aria-label="Account access mode"
              className="mb-6 grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => switchMode('login')}
                className={`rounded-md py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                  mode === 'login'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                onClick={() => switchMode('register')}
                className={`rounded-md py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                  mode === 'register'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Register
              </button>
            </div>

            <div className="mb-5">
              <h2 className="text-xl font-bold text-slate-900">
                {mode === 'login' ? 'Welcome back' : 'Create your student account'}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {mode === 'login'
                  ? 'Sign in to access your saved assignments and deadlines.'
                  : 'Register to start organizing your semester assignments.'}
              </p>
            </div>

            {authError && (
              <div
                role="alert"
                className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-800"
              >
                {authError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label htmlFor="auth-fullname" className="block text-sm font-medium text-slate-700">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="auth-fullname"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0f294a] focus:outline-none focus:ring-2 focus:ring-[#0f294a]/15"
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.fullName}</p>
                  )}
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-sm font-medium text-slate-700">
                  Student Email <span className="text-red-600">*</span>
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@campus.edu"
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0f294a] focus:outline-none focus:ring-2 focus:ring-[#0f294a]/15"
                />
                {fieldErrors.email && (
                  <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="auth-password" className="block text-sm font-medium text-slate-700">
                  Password <span className="text-red-600">*</span>
                </label>
                <input
                  id="auth-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === 'register' ? 'At least 6 characters' : 'Enter your password'}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0f294a] focus:outline-none focus:ring-2 focus:ring-[#0f294a]/15"
                />
                {fieldErrors.password && (
                  <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.password}</p>
                )}
              </div>

              {mode === 'register' && (
                <div>
                  <label htmlFor="auth-major" className="block text-sm font-medium text-slate-700">
                    Major / Program <span className="text-xs font-normal text-slate-400">(optional)</span>
                  </label>
                  <input
                    id="auth-major"
                    type="text"
                    value={major}
                    onChange={(e) => setMajor(e.target.value)}
                    placeholder="e.g. B.S. Computer Science"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0f294a] focus:outline-none focus:ring-2 focus:ring-[#0f294a]/15"
                  />
                </div>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0f294a] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#173a66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294a]"
              >
                <span>{mode === 'login' ? 'Sign In to Dashboard' : 'Create Account'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            <div className="mt-5 border-t border-slate-200 pt-4 text-center">
              <button
                type="button"
                onClick={onUseDemo}
                className="text-sm font-medium text-teal-700 hover:text-teal-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294a]"
              >
                Or continue immediately as Alex Rivera (Demo Student)
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
