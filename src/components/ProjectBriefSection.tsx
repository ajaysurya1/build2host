import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

export type ProjectScopeOption =
  | 'Custom Business Website'
  | 'Back-Office / CRM Automation'
  | 'Website + Automation Bundle';

interface ProjectBriefSectionProps {
  preselectedScope?: ProjectScopeOption;
}

interface BriefFormState {
  name: string;
  email: string;
  company: string;
  scopeType: ProjectScopeOption;
  summary: string;
  consent: boolean;
  honeypot: string;
}

export const ProjectBriefSection: React.FC<ProjectBriefSectionProps> = ({
  preselectedScope,
}) => {
  const [form, setForm] = useState<BriefFormState>({
    name: '',
    email: '',
    company: '',
    scopeType: 'Website + Automation Bundle',
    summary: '',
    consent: false,
    honeypot: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BriefFormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedScope) {
      setForm((prev) => ({
        ...prev,
        scopeType: preselectedScope,
      }));
    }
  }, [preselectedScope]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof BriefFormState, string>> = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }

    if (!form.company.trim()) {
      nextErrors.company = 'Please enter your company or organization.';
    }

    if (!form.summary.trim() || form.summary.trim().length < 15) {
      nextErrors.summary =
        'Please share a brief description of your bottleneck, tools, and desired launch window.';
    }

    if (!form.consent) {
      nextErrors.consent = 'Please confirm the inquiry handling checkbox before submitting.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (form.honeypot.trim().length > 0) {
      setSubmitError('Submission could not be verified. Please try again.');
      return;
    }

    if (!validate()) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  const handleResetForm = () => {
    setSubmitted(false);
    setErrors({});
    setForm({
      name: '',
      email: '',
      company: '',
      scopeType: 'Website + Automation Bundle',
      summary: '',
      consent: false,
      honeypot: '',
    });
  };

  return (
    <section
      id="intake"
      className="bg-[#ECD0AA] text-[#432444] border-b-2 border-[#432444]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Header Column */}
          <div className="reveal lg:col-span-5">
            <p className="font-mono-tabular text-xs sm:text-sm font-bold text-[#683783] mb-3">
              NEW PROJECT INTAKE · 1-BUSINESS-DAY RESPONSE
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[#432444] text-balance">
              Request a Website or Automation Quote
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#432444]/90 mt-5 max-w-md">
              Tell us which manual process or website problem you want fixed. We reply within one business day with initial architecture notes and a fixed-price estimate range.
            </p>
          </div>

          {/* Right Form Container */}
          <div className="reveal lg:col-span-7 bg-[#F4E1C5] border-2 border-[#432444] hard-offset p-6 sm:p-10">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-[#432444] text-white p-6 sm:p-8 border-2 border-[#432444]"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#EBD109] shrink-0 mt-0.5" />
                  <p className="text-base sm:text-lg font-bold text-white leading-relaxed">
                    Thanks for reaching out. Your project brief has been received. We'll review the details and get back to you within one business day.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleResetForm}
                  className="mt-6 min-h-[44px] px-5 py-2.5 bg-[#EBD109] text-[#432444] font-bold text-xs hover:bg-[#ECD0AA] transition-colors cursor-pointer"
                >
                  Send another brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {submitError && (
                  <div
                    role="alert"
                    className="p-3.5 bg-[#432444] text-white border-2 border-[#432444] flex items-start gap-2.5 text-sm"
                  >
                    <AlertCircle className="w-5 h-5 text-[#EBD109] shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Spam trap */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website_url_trap">Leave blank</label>
                  <input
                    id="website_url_trap"
                    name="website_url_trap"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.honeypot}
                    onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="brief-name" className="block text-sm font-bold text-[#432444] mb-1.5">
                      Your full name *
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border-2 border-[#432444] text-sm text-[#432444]"
                    />
                    {errors.name && (
                      <p id="error-name" className="mt-1.5 text-xs font-semibold text-[#8A2B82] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="brief-email" className="block text-sm font-bold text-[#432444] mb-1.5">
                      Work email *
                    </label>
                    <input
                      id="brief-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border-2 border-[#432444] text-sm text-[#432444]"
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-xs font-semibold text-[#8A2B82] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="brief-company" className="block text-sm font-bold text-[#432444] mb-1.5">
                    Company or organization *
                  </label>
                  <input
                    id="brief-company"
                    type="text"
                    required
                    value={form.company}
                    onChange={(e) => {
                      setForm({ ...form, company: e.target.value });
                      if (errors.company) setErrors({ ...errors, company: undefined });
                    }}
                    aria-invalid={Boolean(errors.company)}
                    aria-describedby={errors.company ? 'error-company' : undefined}
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border-2 border-[#432444] text-sm text-[#432444]"
                  />
                  {errors.company && (
                    <p id="error-company" className="mt-1.5 text-xs font-semibold text-[#8A2B82] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.company}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="brief-scope" className="block text-sm font-bold text-[#432444] mb-1.5">
                    What do you need built?
                  </label>
                  <select
                    id="brief-scope"
                    value={form.scopeType}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        scopeType: e.target.value as ProjectScopeOption,
                      })
                    }
                    className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border-2 border-[#432444] text-sm text-[#432444]"
                  >
                    <option value="Custom Business Website">Custom Business Website</option>
                    <option value="Back-Office / CRM Automation">
                      Back-Office / CRM Automation
                    </option>
                    <option value="Website + Automation Bundle">
                      Website + Automation Bundle
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="brief-summary" className="block text-sm font-bold text-[#432444] mb-1.5">
                    Current bottleneck, tools involved, and desired launch window *
                  </label>
                  <textarea
                    id="brief-summary"
                    rows={5}
                    required
                    value={form.summary}
                    onChange={(e) => {
                      setForm({ ...form, summary: e.target.value });
                      if (errors.summary) setErrors({ ...errors, summary: undefined });
                    }}
                    aria-invalid={Boolean(errors.summary)}
                    aria-describedby={errors.summary ? 'error-summary' : undefined}
                    className="w-full p-3.5 bg-white border-2 border-[#432444] text-sm text-[#432444]"
                  />
                  {errors.summary && (
                    <p id="error-summary" className="mt-1.5 text-xs font-semibold text-[#8A2B82] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.summary}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => {
                        setForm({ ...form, consent: e.target.checked });
                        if (errors.consent) setErrors({ ...errors, consent: undefined });
                      }}
                      className="mt-1 w-5 h-5 accent-[#432444] shrink-0"
                    />
                    <span className="text-xs leading-relaxed text-[#432444]/90">
                      I understand build2host.in uses these details strictly to evaluate and reply to my project inquiry. We never sell contact data or subscribe you to marketing lists.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1.5 text-xs font-semibold text-[#8A2B82] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.consent}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#432444]/85">
                    Protected by spam filtering · NDA available on request
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="min-h-[44px] px-6 py-3 bg-[#432444] text-[#EBD109] font-bold text-sm hover:bg-[#683783] hover:text-white transition-colors inline-flex items-center gap-2 disabled:opacity-70 cursor-pointer"
                  >
                    {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    {submitting ? 'Submitting...' : 'Request my estimate'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
