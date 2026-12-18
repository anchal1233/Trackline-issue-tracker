import axios from 'axios';

const baseURL = process.env.NEXT_PUBLIC_API_URL || '/api';

export const apiClient = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export function getApiErrorMessage(error, fallback = 'An unexpected error occurred.') {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 404) {
      return 'The requested issue was not found.';
    }
    const serverMessage =
      error.response?.data && typeof error.response.data === 'object' && error.response.data.message
        ? String(error.response.data.message)
        : null;
    return serverMessage || error.message || fallback;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}

function normalizeIssuePayload(values) {
  return {
    title: String(values.title || '').trim(),
    description: String(values.description || '').trim(),
    status: values.status || 'open',
    priority: values.priority || 'medium',
    assignee: String(values.assignee || '').trim() || 'Unassigned',
  };
}

export async function getIssues() {
  const response = await apiClient.get('/issues');
  return response.data;
}

export async function getIssueById(id) {
  const response = await apiClient.get(`/issues/${encodeURIComponent(id)}`);
  return response.data;
}

export async function createIssue(values) {
  const payload = {
    ...normalizeIssuePayload(values),
    createdAt: new Date().toISOString(),
  };
  const response = await apiClient.post('/issues', payload);
  return response.data;
}

export async function replaceIssue(id, values) {
  const response = await apiClient.put(`/issues/${encodeURIComponent(id)}`, values);
  return response.data;
}

export async function updateIssue(id, values) {
  const payload = normalizeIssuePayload(values);
  const response = await apiClient.patch(`/issues/${encodeURIComponent(id)}`, payload);
  return response.data;
}

export async function updateIssueStatus(id, status) {
  const response = await apiClient.patch(`/issues/${encodeURIComponent(id)}`, { status });
  return response.data;
}
