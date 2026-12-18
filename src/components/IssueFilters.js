'use client';

import { ArrowDown, ArrowUp, Search, X } from 'lucide-react';

export function IssueFilters({
  search,
  status,
  priority,
  sortBy,
  sortOrder,
  onSearchChange,
  onStatusChange,
  onPriorityChange,
  onSortByChange,
  onSortOrderToggle,
  onReset,
}) {
  const hasActiveFilters = search.trim() !== '' || status !== 'all' || priority !== 'all';

  return (
    <section
      aria-label="Filter and sort issues"
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
        <div className="sm:col-span-2 lg:col-span-4">
          <label
            htmlFor="issue-search"
            className="mb-1.5 block text-xs font-medium text-slate-700"
          >
            Search by title
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="issue-search"
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search issues by title..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600/20"
            />
          </div>
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="status-filter"
            className="mb-1.5 block text-xs font-medium text-slate-700"
          >
            Status
          </label>
          <select
            id="status-filter"
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600/20"
          >
            <option value="all">All statuses</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="priority-filter"
            className="mb-1.5 block text-xs font-medium text-slate-700"
          >
            Priority
          </label>
          <select
            id="priority-filter"
            value={priority}
            onChange={(e) => onPriorityChange(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600/20"
          >
            <option value="all">All priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <div className="sm:col-span-2 lg:col-span-4">
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <label
                htmlFor="sort-by"
                className="mb-1.5 block text-xs font-medium text-slate-700"
              >
                Sort by
              </label>
              <select
                id="sort-by"
                value={sortBy}
                onChange={(e) => onSortByChange(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600/20"
              >
                <option value="createdAt">Created Date</option>
                <option value="priority">Priority</option>
              </select>
            </div>

            <button
              type="button"
              onClick={onSortOrderToggle}
              aria-label={`Sort order: ${sortOrder === 'asc' ? 'Ascending' : 'Descending'}. Click to toggle.`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
            >
              {sortOrder === 'asc' ? (
                <>
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  <span>Asc</span>
                </>
              ) : (
                <>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  <span>Desc</span>
                </>
              )}
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onReset}
                aria-label="Clear all filters"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
