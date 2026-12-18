'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { IssueForm } from '@/components/IssueForm';
import { createIssue, getApiErrorMessage } from '@/lib/api';

export default function CreateIssuePage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(null);

  const handleCreate = async (values) => {
    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(null);

    try {
      const created = await createIssue(values);
      setSubmitSuccess('Issue created successfully! Redirecting...');
      router.push(`/issues/${created.id}`);
    } catch (err) {
      setSubmitError(getApiErrorMessage(err, 'Failed to create issue. Please try again.'));
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <Link
          href="/issues"
          className="inline-flex items-center gap-1.5 rounded text-sm font-medium text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Issues</span>
        </Link>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">Create Issue</h1>
        <p className="mt-1 text-sm text-slate-600">
          Log a new bug, task, or improvement for your team.
        </p>
      </div>

      <IssueForm
        submitLabel="Create Issue"
        cancelTo="/issues"
        isSubmitting={isSubmitting}
        submitError={submitError}
        submitSuccess={submitSuccess}
        onSubmit={handleCreate}
      />
    </div>
  );
}
