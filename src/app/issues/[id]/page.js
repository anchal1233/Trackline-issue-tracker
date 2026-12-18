'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ArrowLeft, Calendar, Pencil, User } from 'lucide-react';
import { ErrorState } from '@/components/ErrorState';
import { LoadingState } from '@/components/LoadingState';
import { PriorityBadge } from '@/components/PriorityBadge';
import { StatusBadge } from '@/components/StatusBadge';
import { getApiErrorMessage, getIssueById } from '@/lib/api';
import { formatDateTime } from '@/utils/date';

export default function IssueDetailsPage() {
  const params = useParams();
  const id = params?.id;

  const [issue, setIssue] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadIssue = useCallback(async () => {
    if (!id) {
      setError('Invalid issue ID.');
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const data = await getIssueById(id);
      setIssue(data);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load issue details.'));
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadIssue();
  }, [loadIssue]);

  if (isLoading) {
    return <LoadingState message="Loading issue details..." />;
  }

  if (error || !issue) {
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
          title="Issue unavailable"
          message={error || 'Issue not found.'}
          onRetry={loadIssue}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/issues"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Issues</span>
        </Link>

        <Link
          href={`/issues/${issue.id}/edit`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        >
          <Pencil className="h-4 w-4" aria-hidden="true" />
          <span>Edit Issue</span>
        </Link>
      </div>

      <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
          <span>Issue #{issue.id}</span>
          <span aria-hidden="true">•</span>
          <StatusBadge status={issue.status} />
          <PriorityBadge priority={issue.priority} />
        </div>

        <h1 className="mt-3 break-words text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          {issue.title}
        </h1>

        <dl className="mt-5 grid grid-cols-1 gap-4 border-y border-slate-100 py-4 text-sm sm:grid-cols-2">
          <div className="flex items-center gap-2.5">
            <User className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            <div>
              <dt className="text-xs font-medium text-slate-500">Assignee</dt>
              <dd className="font-medium text-slate-900">{issue.assignee}</dd>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Calendar className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            <div>
              <dt className="text-xs font-medium text-slate-500">Created At</dt>
              <dd className="font-medium text-slate-900">
                <time dateTime={issue.createdAt}>{formatDateTime(issue.createdAt)}</time>
              </dd>
            </div>
          </div>
        </dl>

        <section className="mt-5">
          <h2 className="text-sm font-semibold text-slate-900">Description</h2>
          <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-700">
            {issue.description?.trim() ? issue.description : 'No description provided.'}
          </p>
        </section>
      </article>
    </div>
  );
}
