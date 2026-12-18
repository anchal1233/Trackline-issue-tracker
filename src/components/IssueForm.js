'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import {
  DESCRIPTION_MAX_LENGTH,
  TITLE_MAX_LENGTH,
  hasValidationErrors,
  validateIssueForm,
} from '@/utils/validation';

const DEFAULT_VALUES = {
  title: '',
  description: '',
  status: 'open',
  priority: 'medium',
  assignee: '',
};

export function IssueForm({
  initialValues = DEFAULT_VALUES,
  submitLabel,
  cancelTo,
  isSubmitting,
  submitError,
  submitSuccess,
  onSubmit,
}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateIssueForm(values);
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      return;
    }

    await onSubmit(values);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6"
    >
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {submitSuccess && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-800"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
          <span>{submitSuccess}</span>
        </div>
      )}

      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label htmlFor="issue-title" className="block text-sm font-medium text-slate-700">
            Title <span className="text-rose-600">*</span>
          </label>
          <span className="text-xs text-slate-400">
            {values.title.trim().length}/{TITLE_MAX_LENGTH}
          </span>
        </div>
        <input
          id="issue-title"
          name="title"
          type="text"
          value={values.title}
          onChange={(e) => {
            const nextTitle = e.target.value;
            setValues((prev) => ({ ...prev, title: nextTitle }));
            if (errors.title) {
              setErrors((prev) => ({ ...prev, title: undefined }));
            }
          }}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'issue-title-error' : undefined}
          placeholder="e.g., Login button unresponsive on mobile"
          className={`w-full rounded-lg border px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600/20 ${
            errors.title
              ? 'border-rose-400 bg-rose-50/40 focus-visible:border-rose-500'
              : 'border-slate-300 bg-white focus-visible:border-indigo-600'
          }`}
        />
        {errors.title && (
          <p id="issue-title-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.title}
          </p>
        )}
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label htmlFor="issue-description" className="block text-sm font-medium text-slate-700">
            Description
          </label>
          <span className="text-xs text-slate-400">
            {values.description.length}/{DESCRIPTION_MAX_LENGTH}
          </span>
        </div>
        <textarea
          id="issue-description"
          name="description"
          rows={4}
          value={values.description}
          onChange={(e) => {
            const nextDesc = e.target.value;
            setValues((prev) => ({ ...prev, description: nextDesc }));
            if (errors.description) {
              setErrors((prev) => ({ ...prev, description: undefined }));
            }
          }}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'issue-description-error' : undefined}
          placeholder="Add steps to reproduce, expected behavior, or implementation notes..."
          className={`w-full rounded-lg border px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600/20 ${
            errors.description
              ? 'border-rose-400 bg-rose-50/40 focus-visible:border-rose-500'
              : 'border-slate-300 bg-white focus-visible:border-indigo-600'
          }`}
        />
        {errors.description && (
          <p
            id="issue-description-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-rose-600"
          >
            {errors.description}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="issue-status" className="mb-1.5 block text-sm font-medium text-slate-700">
            Status
          </label>
          <select
            id="issue-status"
            name="status"
            value={values.status}
            onChange={(e) => setValues((prev) => ({ ...prev, status: e.target.value }))}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600/20"
          >
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div>
          <label htmlFor="issue-priority" className="mb-1.5 block text-sm font-medium text-slate-700">
            Priority
          </label>
          <select
            id="issue-priority"
            name="priority"
            value={values.priority}
            onChange={(e) => setValues((prev) => ({ ...prev, priority: e.target.value }))}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600/20"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label htmlFor="issue-assignee" className="mb-1.5 block text-sm font-medium text-slate-700">
            Assignee
          </label>
          <input
            id="issue-assignee"
            name="assignee"
            type="text"
            value={values.assignee}
            onChange={(e) => setValues((prev) => ({ ...prev, assignee: e.target.value }))}
            placeholder="e.g., Priya Nair"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600/20"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
        <Link
          href={cancelTo}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
