'use client';

import { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { AlertCircle, X } from 'lucide-react';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import { IssueFilters } from '@/components/IssueFilters';
import { IssueList } from '@/components/IssueList';
import { LoadingState } from '@/components/LoadingState';
import { StatsCards } from '@/components/StatsCards';
import { useDebounce } from '@/hooks/useDebounce';
import { useIssues } from '@/hooks/useIssues';
import { calculateIssueStats, filterAndSortIssues } from '@/utils/issueFilters';

const VALID_STATUSES = new Set(['all', 'open', 'in_progress', 'done']);
const VALID_PRIORITIES = new Set(['all', 'low', 'medium', 'high']);
const VALID_SORT_BY = new Set(['createdAt', 'priority']);
const VALID_SORT_ORDER = new Set(['asc', 'desc']);

function IssuesDashboardContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const {
    issues,
    isLoading,
    error,
    statusError,
    updatingId,
    retry,
    clearStatusError,
    changeIssueStatus,
  } = useIssues();

  const urlQuery = searchParams.get('q') || '';
  const rawStatus = searchParams.get('status') || 'all';
  const rawPriority = searchParams.get('priority') || 'all';
  const rawSortBy = searchParams.get('sortBy') || 'createdAt';
  const rawSortOrder = searchParams.get('sortOrder') || 'desc';

  const status = VALID_STATUSES.has(rawStatus) ? rawStatus : 'all';
  const priority = VALID_PRIORITIES.has(rawPriority) ? rawPriority : 'all';
  const sortBy = VALID_SORT_BY.has(rawSortBy) ? rawSortBy : 'createdAt';
  const sortOrder = VALID_SORT_ORDER.has(rawSortOrder) ? rawSortOrder : 'desc';

  const [searchTerm, setSearchTerm] = useState(urlQuery);
  const debouncedSearch = useDebounce(searchTerm, 300);

  useEffect(() => {
    setSearchTerm(urlQuery);
  }, [urlQuery]);

  const updateQueryParams = useCallback(
    (updates) => {
      const next = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (!value || value === 'all') {
          next.delete(key);
        } else {
          next.set(key, value);
        }
      });
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  useEffect(() => {
    const trimmedDebounced = debouncedSearch.trim();
    if (trimmedDebounced !== urlQuery) {
      updateQueryParams({ q: trimmedDebounced || null });
    }
  }, [debouncedSearch, urlQuery, updateQueryParams]);

  const stats = useMemo(() => calculateIssueStats(issues), [issues]);

  const filteredIssues = useMemo(
    () =>
      filterAndSortIssues(issues, {
        search: debouncedSearch,
        status,
        priority,
        sortBy,
        sortOrder,
      }),
    [issues, debouncedSearch, status, priority, sortBy, sortOrder],
  );

  const handleReset = () => {
    setSearchTerm('');
    router.replace(pathname, { scroll: false });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Issues</h1>
          <p className="mt-0.5 text-sm text-slate-600">
            Track, filter, and update team issues across your workspace.
          </p>
        </div>
        <div className="text-sm text-slate-500">
          Showing <span className="font-semibold text-slate-900">{filteredIssues.length}</span> of{' '}
          <span className="font-semibold text-slate-900">{issues.length}</span> issues
        </div>
      </div>

      <StatsCards stats={stats} />

      <IssueFilters
        search={searchTerm}
        status={status}
        priority={priority}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSearchChange={setSearchTerm}
        onStatusChange={(next) => updateQueryParams({ status: next })}
        onPriorityChange={(next) => updateQueryParams({ priority: next })}
        onSortByChange={(next) => updateQueryParams({ sortBy: next })}
        onSortOrderToggle={() =>
          updateQueryParams({ sortOrder: sortOrder === 'asc' ? 'desc' : 'asc' })
        }
        onReset={handleReset}
      />

      {statusError && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
            <span>{statusError}</span>
          </div>
          <button
            type="button"
            onClick={clearStatusError}
            aria-label="Dismiss status update error"
            className="rounded-md p-1 text-rose-600 hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {isLoading ? (
        <LoadingState />
      ) : error ? (
        <ErrorState message={error} onRetry={retry} />
      ) : filteredIssues.length === 0 ? (
        <EmptyState hasAnyIssues={issues.length > 0} onReset={handleReset} />
      ) : (
        <IssueList
          issues={filteredIssues}
          updatingId={updatingId}
          onStatusChange={changeIssueStatus}
        />
      )}
    </div>
  );
}

export default function IssuesDashboardPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <IssuesDashboardContent />
    </Suspense>
  );
}
