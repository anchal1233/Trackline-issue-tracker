const PRIORITY_WEIGHT = {
  low: 1,
  medium: 2,
  high: 3,
};

export function filterIssues(issues, search = '', status = 'all', priority = 'all') {
  const normalizedSearch = String(search).trim().toLowerCase();

  return issues.filter((issue) => {
    if (normalizedSearch && !issue.title.toLowerCase().includes(normalizedSearch)) {
      return false;
    }
    if (status !== 'all' && issue.status !== status) {
      return false;
    }
    if (priority !== 'all' && issue.priority !== priority) {
      return false;
    }
    return true;
  });
}

export function sortIssues(issues, sortBy = 'createdAt', sortOrder = 'desc') {
  const multiplier = sortOrder === 'asc' ? 1 : -1;

  return [...issues].sort((a, b) => {
    if (sortBy === 'priority') {
      const diff = (PRIORITY_WEIGHT[a.priority] || 0) - (PRIORITY_WEIGHT[b.priority] || 0);
      if (diff !== 0) {
        return diff * multiplier;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }

    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return (dateA - dateB) * multiplier;
  });
}

export function filterAndSortIssues(issues, options = {}) {
  const {
    search = '',
    status = 'all',
    priority = 'all',
    sortBy = 'createdAt',
    sortOrder = 'desc',
  } = options;

  const filtered = filterIssues(issues, search, status, priority);
  return sortIssues(filtered, sortBy, sortOrder);
}

export function calculateIssueStats(issues) {
  return issues.reduce(
    (acc, issue) => {
      acc.total += 1;
      if (issue.status === 'open') acc.open += 1;
      else if (issue.status === 'in_progress') acc.inProgress += 1;
      else if (issue.status === 'done') acc.done += 1;
      return acc;
    },
    { total: 0, open: 0, inProgress: 0, done: 0 },
  );
}
