import { describe, expect, it } from 'vitest';
import {
  calculateIssueStats,
  filterAndSortIssues,
  filterIssues,
  sortIssues,
} from '@/utils/issueFilters';

const SAMPLE_ISSUES = [
  {
    id: '1',
    title: 'Login button unresponsive on mobile',
    description: 'Tapping the button does nothing on iOS Safari.',
    status: 'open',
    priority: 'high',
    assignee: 'Priya Nair',
    createdAt: '2026-12-18T09:30:00Z',
  },
  {
    id: '2',
    title: 'Add keyboard navigation to modal',
    description: 'Support arrow keys and Escape.',
    status: 'in_progress',
    priority: 'medium',
    assignee: 'Anchal Gautam',
    createdAt: '2026-12-17T09:30:00Z',
  },
  {
    id: '3',
    title: 'Resolve CSV export encoding issue',
    description: 'Add UTF-8 BOM header.',
    status: 'done',
    priority: 'low',
    assignee: 'Marcus Chen',
    createdAt: '2026-12-16T09:30:00Z',
  },
  {
    id: '4',
    title: 'Login session expires too early on Safari',
    description: 'Cookie SameSite attribute misconfigured.',
    status: 'open',
    priority: 'medium',
    assignee: 'Elena Rostova',
    createdAt: '2026-12-15T09:30:00Z',
  },
];

describe('Search, filters, and sorting', () => {
  it('filters issues by title case-insensitively', () => {
    const result = filterIssues(SAMPLE_ISSUES, 'login', 'all', 'all');
    expect(result).toHaveLength(2);
    expect(result.map((i) => i.id)).toEqual(['1', '4']);
  });

  it('filters issues by status', () => {
    const openIssues = filterIssues(SAMPLE_ISSUES, '', 'open', 'all');
    expect(openIssues).toHaveLength(2);
    expect(openIssues.every((i) => i.status === 'open')).toBe(true);

    const doneIssues = filterIssues(SAMPLE_ISSUES, '', 'done', 'all');
    expect(doneIssues).toHaveLength(1);
    expect(doneIssues[0].id).toBe('3');
  });

  it('filters issues by priority', () => {
    const highIssues = filterIssues(SAMPLE_ISSUES, '', 'all', 'high');
    expect(highIssues).toHaveLength(1);
    expect(highIssues[0].id).toBe('1');

    const mediumIssues = filterIssues(SAMPLE_ISSUES, '', 'all', 'medium');
    expect(mediumIssues).toHaveLength(2);
  });

  it('combines search, status, and priority filters simultaneously', () => {
    const result = filterAndSortIssues(SAMPLE_ISSUES, {
      search: 'login',
      status: 'open',
      priority: 'medium',
      sortBy: 'createdAt',
      sortOrder: 'desc',
    });

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('4');
  });

  it('sorts issues by createdAt ascending and descending', () => {
    const asc = sortIssues(SAMPLE_ISSUES, 'createdAt', 'asc');
    expect(asc.map((i) => i.id)).toEqual(['4', '3', '2', '1']);

    const desc = sortIssues(SAMPLE_ISSUES, 'createdAt', 'desc');
    expect(desc.map((i) => i.id)).toEqual(['1', '2', '3', '4']);
  });

  it('sorts issues by priority high-to-low and low-to-high', () => {
    const lowToHigh = sortIssues(SAMPLE_ISSUES, 'priority', 'asc');
    expect(lowToHigh[0].priority).toBe('low');
    expect(lowToHigh[lowToHigh.length - 1].priority).toBe('high');

    const highToLow = sortIssues(SAMPLE_ISSUES, 'priority', 'desc');
    expect(highToLow[0].priority).toBe('high');
    expect(highToLow[highToLow.length - 1].priority).toBe('low');
  });

  it('computes issue statistics accurately', () => {
    expect(calculateIssueStats(SAMPLE_ISSUES)).toEqual({
      total: 4,
      open: 2,
      inProgress: 1,
      done: 1,
    });
  });
});
