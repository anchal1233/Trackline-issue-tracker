'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { ErrorState } from '@/components/ErrorState';
import { IssueForm } from '@/components/IssueForm';
import { LoadingState } from '@/components/LoadingState';
import { getApiErrorMessage, getIssueById, updateIssue } from '@/lib/api';

export default function EditIssuePage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [issue, setIssue] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(null);

  const loadIssue = useCallback(async () => {
    if (!id) {
      setLoadError('Invalid issue ID.');
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setLoadError(null);
    try {
      const data = await getIssueById(id);
      setIssue(data);
    } catch (err) {
      setLoadError(getApiErrorMessage(err, 'Failed to load issue for editing.'));
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadIssue();
  }, [loadIssue]);

  const handleUpdate = async (values) => {
    if (!id) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(null);

    try {
      await updateIssue(id, values);
      setSubmitSuccess('Issue updated successfully! Redirecting...');
      router.push(`/issues/${id}`);
    } catch (err) {
      setSubmitError(getApiErrorMessage(err, 'Failed to save changes. Please try again.'));
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <LoadingState message="Loading issue..." />;
  }

  if (loadError || !issue) {
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <Link
          href="/issues"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Issues</span>
        </Link>
        <ErrorState
          title="Unable to edit issue"
          message={loadError || 'Issue not found.'}
          onRetry={loadIssue}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <Link
          href={`/issues/${issue.id}`}
          className="inline-flex items-center gap-1.5 rounded text-sm font-medium text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Issue #{issue.id}</span>
        </Link>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">Edit Issue</h1>
        <p className="mt-1 text-sm text-slate-600">Update details for issue #{issue.id}.</p>
      </div>

      <IssueForm
        initialValues={{
          title: issue.title,
          description: issue.description || '',
          status: issue.status,
          priority: issue.priority,
          assignee: issue.assignee || '',
        }}
        submitLabel="Save Changes"
        cancelTo={`/issues/${issue.id}`}
        isSubmitting={isSubmitting}
        submitError={submitError}
        submitSuccess={submitSuccess}
        onSubmit={handleUpdate}
      />
    </div>
  );
}
