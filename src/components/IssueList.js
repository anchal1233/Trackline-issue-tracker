'use client';

import Link from 'next/link';
import { Eye, Pencil } from 'lucide-react';
import { formatDate } from '@/utils/date';
import { IssueCard } from './IssueCard';
import { PriorityBadge } from './PriorityBadge';

const STATUS_SELECT_STYLES = {
  open: 'border-sky-200 bg-sky-50 text-sky-800',
  in_progress: 'border-amber-200 bg-amber-50 text-amber-800',
  done: 'border-emerald-200 bg-emerald-50 text-emerald-800',
};

export function IssueList({ issues, updatingId, onStatusChange }) {
  return (
    <div>
      {/* Desktop table view */}
      <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs md:block">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
              <tr>
                <th scope="col" className="px-4 py-3.5">
                  Title
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Status
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Priority
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Assignee
                </th>
                <th scope="col" className="px-4 py-3.5">
                  Created
                </th>
                <th scope="col" className="px-4 py-3.5 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {issues.map((issue) => (
                <tr key={issue.id} className="transition-colors hover:bg-slate-50/80">
                  <td className="max-w-md px-4 py-3.5 font-medium text-slate-900">
                    <Link
                      href={`/issues/${issue.id}`}
                      className="block truncate rounded text-slate-900 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                      title={issue.title}
                    >
                      {issue.title}
                    </Link>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <label htmlFor={`status-desktop-${issue.id}`} className="sr-only">
                      Status for {issue.title}
                    </label>
                    <select
                      id={`status-desktop-${issue.id}`}
                      value={issue.status}
                      disabled={updatingId === issue.id}
                      onChange={(e) => onStatusChange(issue.id, e.target.value)}
                      className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-1 disabled:opacity-60 ${
                        STATUS_SELECT_STYLES[issue.status] || STATUS_SELECT_STYLES.open
                      }`}
                    >
                      <option value="open">Open</option>
                      <option value="in_progress">In Progress</option>
                      <option value="done">Done</option>
                    </select>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <PriorityBadge priority={issue.priority} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-slate-600">
                    {issue.assignee}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-slate-500">
                    <time dateTime={issue.createdAt}>{formatDate(issue.createdAt)}</time>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right">
                    <div className="inline-flex items-center justify-end gap-2">
                      <Link
                        href={`/issues/${issue.id}`}
                        aria-label={`View ${issue.title}`}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View</span>
                      </Link>
                      <Link
                        href={`/issues/${issue.id}/edit`}
                        aria-label={`Edit ${issue.title}`}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile card list view */}
      <ul className="space-y-3 md:hidden" aria-label="Issues list">
        {issues.map((issue) => (
          <IssueCard
            key={issue.id}
            issue={issue}
            isUpdating={updatingId === issue.id}
            onStatusChange={onStatusChange}
          />
        ))}
      </ul>
    </div>
  );
}
