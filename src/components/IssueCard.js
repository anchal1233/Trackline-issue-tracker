'use client';

import Link from 'next/link';
import { Eye, Pencil } from 'lucide-react';
import { formatDate } from '@/utils/date';
import { PriorityBadge } from './PriorityBadge';

const STATUS_SELECT_STYLES = {
  open: 'border-sky-200 bg-sky-50 text-sky-800',
  in_progress: 'border-amber-200 bg-amber-50 text-amber-800',
  done: 'border-emerald-200 bg-emerald-50 text-emerald-800',
};

export function IssueCard({ issue, isUpdating, onStatusChange }) {
  return (
    <li className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
      <div className="flex items-start justify-between gap-2">
        <Link
          href={`/issues/${issue.id}`}
          className="break-words text-sm font-semibold text-slate-900 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
        >
          {issue.title}
        </Link>
        <PriorityBadge priority={issue.priority} />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>{issue.assignee}</span>
        <time dateTime={issue.createdAt}>{formatDate(issue.createdAt)}</time>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <div>
          <label htmlFor={`status-mobile-${issue.id}`} className="sr-only">
            Status for {issue.title}
          </label>
          <select
            id={`status-mobile-${issue.id}`}
            value={issue.status}
            disabled={isUpdating}
            onChange={(e) => onStatusChange(issue.id, e.target.value)}
            className={`rounded-md border px-2.5 py-1.5 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-1 disabled:opacity-60 ${
              STATUS_SELECT_STYLES[issue.status] || STATUS_SELECT_STYLES.open
            }`}
          >
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/issues/${issue.id}`}
            aria-label={`View ${issue.title}`}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View</span>
          </Link>
          <Link
            href={`/issues/${issue.id}/edit`}
            aria-label={`Edit ${issue.title}`}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit</span>
          </Link>
        </div>
      </div>
    </li>
  );
}
