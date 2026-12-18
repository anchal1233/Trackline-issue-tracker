import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import * as api from '@/lib/api';
import IssuesDashboardPage from '@/app/issues/page';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ replace: vi.fn(), push: vi.fn() }),
  usePathname: () => '/issues',
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock('@/lib/api', () => ({
  getIssues: vi.fn(),
  getIssueById: vi.fn(),
  createIssue: vi.fn(),
  updateIssue: vi.fn(),
  updateIssueStatus: vi.fn(),
  getApiErrorMessage: (err, fallback) => (err instanceof Error ? err.message : fallback),
}));

const MOCK_ISSUES = [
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
];

describe('API error handling and optimistic status rollback', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('displays an error state with retry button when fetching issues fails', async () => {
    api.getIssues.mockRejectedValueOnce(new Error('Network Error'));

    render(<IssuesDashboardPage />);

    expect(await screen.findByText('Unable to load issues')).toBeInTheDocument();
    expect(screen.getByText('Network Error')).toBeInTheDocument();

    api.getIssues.mockResolvedValueOnce(MOCK_ISSUES);
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /retry/i }));

    expect(
      await screen.findAllByText('Login button unresponsive on mobile'),
    ).not.toHaveLength(0);
    expect(api.getIssues).toHaveBeenCalledTimes(2);
  });

  it('restores the previous status and displays an error when status update fails', async () => {
    api.getIssues.mockResolvedValueOnce(MOCK_ISSUES);
    api.updateIssueStatus.mockRejectedValueOnce(new Error('Server unavailable'));

    render(<IssuesDashboardPage />);

    const statusSelects = await screen.findAllByLabelText(
      'Status for Login button unresponsive on mobile',
    );
    const desktopSelect = statusSelects[0];
    expect(desktopSelect.value).toBe('open');

    const user = userEvent.setup();
    await user.selectOptions(desktopSelect, 'done');

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent('Server unavailable');
    });

    // Previous status 'open' must be restored
    expect(desktopSelect.value).toBe('open');
  });
});
