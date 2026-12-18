import Link from 'next/link';
import { Inbox, Plus } from 'lucide-react';

export function EmptyState({ hasAnyIssues, onReset }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-14 text-center">
      <div className="rounded-full bg-slate-100 p-3 text-slate-500">
        <Inbox className="h-6 w-6" aria-hidden="true" />
      </div>
      <h2 className="mt-3 text-base font-semibold text-slate-900">
        {hasAnyIssues ? 'No matching issues' : 'No issues yet'}
      </h2>
      <p className="mt-1 max-w-md text-sm text-slate-600">
        {hasAnyIssues
          ? 'Try adjusting your search query or clearing the active filters.'
          : 'Get started by creating the first issue for your team.'}
      </p>
      {hasAnyIssues ? (
        <button
          type="button"
          onClick={onReset}
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        >
          Clear filters
        </button>
      ) : (
        <Link
          href="/issues/new"
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Create Issue</span>
        </Link>
      )}
    </div>
  );
}
