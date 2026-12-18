'use client';

import { useCallback, useEffect, useState } from 'react';
import { getApiErrorMessage, getIssues, updateIssueStatus } from '@/lib/api';

export function useIssues() {
  const [issues, setIssues] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusError, setStatusError] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchIssues = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getIssues();
      setIssues(data);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load issues. Please try again.'));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchIssues();
  }, [fetchIssues]);

  const changeIssueStatus = useCallback(
    async (id, nextStatus) => {
      const targetIssue = issues.find((issue) => issue.id === id);
      if (!targetIssue || targetIssue.status === nextStatus) {
        return;
      }

      const previousStatus = targetIssue.status;
      setStatusError(null);
      setUpdatingId(id);

      // Optimistically update UI immediately
      setIssues((prev) =>
        prev.map((issue) => (issue.id === id ? { ...issue, status: nextStatus } : issue)),
      );

      try {
        const updated = await updateIssueStatus(id, nextStatus);
        setIssues((prev) => prev.map((issue) => (issue.id === id ? updated : issue)));
      } catch (err) {
        // Restore previous status if request fails
        setIssues((prev) =>
          prev.map((issue) =>
            issue.id === id ? { ...issue, status: previousStatus } : issue,
          ),
        );
        setStatusError(
          getApiErrorMessage(
            err,
            `Failed to update status for "${targetIssue.title}". Reverted to previous status.`,
          ),
        );
      } finally {
        setUpdatingId(null);
      }
    },
    [issues],
  );

  const clearStatusError = useCallback(() => {
    setStatusError(null);
  }, []);

  return {
    issues,
    isLoading,
    error,
    statusError,
    updatingId,
    retry: fetchIssues,
    clearStatusError,
    changeIssueStatus,
  };
}
