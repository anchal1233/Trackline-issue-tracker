import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IssueForm } from '@/components/IssueForm';
import { validateIssueForm } from '@/utils/validation';

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

function renderIssueForm(overrides = {}) {
  const onSubmit = vi.fn().mockResolvedValue(undefined);
  render(
    <IssueForm
      submitLabel="Create Issue"
      cancelTo="/issues"
      isSubmitting={false}
      submitError={null}
      submitSuccess={null}
      onSubmit={onSubmit}
      {...overrides}
    />,
  );
  return { onSubmit };
}

describe('Form validation utilities and IssueForm', () => {
  it('returns error for empty title', async () => {
    const user = userEvent.setup();
    const { onSubmit } = renderIssueForm();

    await user.click(screen.getByRole('button', { name: /create issue/i }));

    expect(screen.getByText('Title is required.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('returns error for title shorter than 5 characters', async () => {
    const user = userEvent.setup();
    const { onSubmit } = renderIssueForm();

    await user.type(screen.getByLabelText(/title/i), 'Bug');
    await user.click(screen.getByRole('button', { name: /create issue/i }));

    expect(screen.getByText('Title must be at least 5 characters.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('returns error for title longer than 80 characters', async () => {
    const user = userEvent.setup();
    const { onSubmit } = renderIssueForm();

    await user.type(screen.getByLabelText(/title/i), 'A'.repeat(81));
    await user.click(screen.getByRole('button', { name: /create issue/i }));

    expect(screen.getByText('Title must be at most 80 characters.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('returns error for description longer than 500 characters', () => {
    const errors = validateIssueForm({
      title: 'Valid issue title',
      description: 'D'.repeat(501),
      status: 'open',
      priority: 'medium',
      assignee: 'Priya Nair',
    });

    expect(errors.description).toBe('Description must be at most 500 characters.');
  });

  it('submits valid title and optional description without errors', async () => {
    const user = userEvent.setup();
    const { onSubmit } = renderIssueForm();

    await user.type(screen.getByLabelText(/title/i), 'Fix login redirect bug');
    await user.type(screen.getByLabelText(/description/i), 'Redirects to /undefined after login.');
    await user.selectOptions(screen.getByLabelText(/priority/i), 'high');
    await user.type(screen.getByLabelText(/assignee/i), 'Priya Nair');

    await user.click(screen.getByRole('button', { name: /create issue/i }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith({
      title: 'Fix login redirect bug',
      description: 'Redirects to /undefined after login.',
      status: 'open',
      priority: 'high',
      assignee: 'Priya Nair',
    });
  });

  it('disables the save button while submitting', () => {
    renderIssueForm({ isSubmitting: true });
    expect(screen.getByRole('button', { name: /saving/i })).toBeDisabled();
  });
});
