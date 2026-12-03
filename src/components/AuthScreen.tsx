import {
  CheckCircle2,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import {
  EDUCATION_ENTRIES,
  PORTFOLIO_PROFILE,
  PORTFOLIO_PROJECTS,
  PORTFOLIO_SKILLS,
} from '../data/sampleAssignments';

interface AuthScreenProps {
  onOpenResumeModal: () => void;
  onContactSubmit: (params: { name: string; email: string; message: string }) => void;
}

export default function AuthScreen({
  onOpenResumeModal,
  onContactSubmit,
}: AuthScreenProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) {
      nextErrors.message = 'Please enter a short message.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onContactSubmit({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
    setName('');
    setEmail('');
    setMessage('');
  }

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* RESUME SECTION */}
      <section id="resume" aria-labelledby="resume-heading" className="scroll-mt-24">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-2">
            <span className="inline-flex w-fit items-center gap-1.5 font-mono-num text-xs font-semibold uppercase tracking-wider text-teal-400">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              05 · Resume
            </span>
            <h2
              id="resume-heading"
              className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Resume & Profile Summary
            </h2>
            <p className="max-w-2xl text-sm text-slate-400">
              Structured summary of my academic background, technical skills, and project work with a
              resume download placeholder.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenResumeModal}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume (Placeholder)</span>
          </button>
        </div>

        <div className="dark-card rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-bold text-white">{PORTFOLIO_PROFILE.name}</h3>
              <p className="mt-0.5 text-sm font-medium text-teal-300">{PORTFOLIO_PROFILE.role}</p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-1.5 font-mono-num text-xs font-medium text-amber-200">
              PDF Placeholder: {PORTFOLIO_PROFILE.placeholders.resumeFile}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Education Summary */}
            <div className="rounded-xl border border-slate-800/90 bg-slate-900/50 p-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Education
              </h4>
              <p className="mt-2 text-sm font-bold text-white">{EDUCATION_ENTRIES[0].program}</p>
              <p className="mt-1 text-xs text-slate-400">
                {EDUCATION_ENTRIES[0].institutionPlaceholder}
              </p>
              <p className="mt-2 font-mono-num text-[11px] text-teal-300">
                {EDUCATION_ENTRIES[0].timeframePlaceholder}
              </p>
            </div>

            {/* Skills Summary */}
            <div className="rounded-xl border border-slate-800/90 bg-slate-900/50 p-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Core Technical Skills
              </h4>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {PORTFOLIO_SKILLS.map((skill) => (
                  <span
                    key={skill.name}
                    className="rounded-md border border-slate-700/80 bg-slate-950/80 px-2 py-1 font-mono-num text-[11px] font-medium text-slate-200"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Projects Summary */}
            <div className="rounded-xl border border-slate-800/90 bg-slate-900/50 p-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Key Projects
              </h4>
              <ul className="mt-3 space-y-2">
                {PORTFOLIO_PROJECTS.map((proj) => (
                  <li key={proj.id} className="flex items-center gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                    <span className="font-semibold">{proj.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24">
        <div className="mb-8 flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-1.5 font-mono-num text-xs font-semibold uppercase tracking-wider text-teal-400">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            06 · Contact
          </span>
          <h2 id="contact-heading" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Get in Touch
          </h2>
          <p className="max-w-2xl text-sm text-slate-400">
            Interested in collaborating on engineering projects, internships, or software builds?
            Send a note below or update the contact placeholders with your direct links.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact Placeholders */}
          <div className="space-y-4 lg:col-span-5">
            <div className="dark-card rounded-2xl p-6 space-y-4">
              <h3 className="text-base font-bold text-white">Contact Channels</h3>
              <p className="text-xs leading-relaxed text-slate-400">
                Direct personal contact details are intentionally kept as placeholders and can be
                updated anytime.
              </p>

              <div className="space-y-3 pt-1">
                <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3">
                  <Mail className="h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-300">
                    {PORTFOLIO_PROFILE.placeholders.email}
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3">
                  <Github className="h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-300">
                    {PORTFOLIO_PROFILE.placeholders.github}
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3">
                  <Linkedin className="h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-300">
                    {PORTFOLIO_PROFILE.placeholders.linkedin}
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3">
                  <MapPin className="h-4 w-4 shrink-0 text-teal-300" aria-hidden="true" />
                  <span className="text-xs font-medium text-slate-300">
                    {PORTFOLIO_PROFILE.placeholders.location}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Message Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="dark-card space-y-4 rounded-2xl p-6 sm:p-8"
            >
              <h3 className="text-base font-bold text-white">Send a Message</h3>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    Your Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400/20"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                    Your Email <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400/20"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                  Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message for Chandu MR..."
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-teal-400 focus:outline-none focus:ring-2 focus:ring-teal-400/20"
                />
                {errors.message && (
                  <p className="mt-1 text-xs font-medium text-rose-400">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
