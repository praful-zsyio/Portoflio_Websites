const DEFAULT_PROD_API_BASE = 'https://portoflio-websites-4.onrender.com/api';
const RAW_BACKEND_URL = (import.meta.env.VITE_BACKEND_URL || '').trim().replace(/\/+$/, '');
const RAW_API_BASE = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
const API_BASE =
  RAW_API_BASE ||
  (RAW_BACKEND_URL
    ? `${RAW_BACKEND_URL}/api`
    : import.meta.env.PROD
      ? DEFAULT_PROD_API_BASE
      : '/api');

export function getApiBaseUrl() {
  return API_BASE;
}

async function parseJsonSafe(response) {
  const raw = await response.text();
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function extractErrorMessage(data, fallback) {
  if (typeof data === 'object' && data !== null) {
    const joined = Object.values(data).flat().map(String).join(' ');
    if (joined) return joined;
  }
  return fallback;
}

export async function fetchPortfolioOverview(signal) {
  const response = await fetch(`${API_BASE}/portfolio/`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });
  if (!response.ok) {
    throw new Error(`Portfolio fetch failed (${response.status})`);
  }
  return response.json();
}

export async function fetchProjectsByTech(tech) {
  const qs = tech && tech !== 'ALL' ? `?tech=${encodeURIComponent(tech)}` : '';
  const response = await fetch(`${API_BASE}/projects/${qs}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`Projects fetch failed (${response.status})`);
  }
  return response.json();
}

export async function submitContactInquiry(payload) {
  const response = await fetch(`${API_BASE}/contact/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });
  const data = await parseJsonSafe(response);
  if (!response.ok) {
    throw new Error(
      extractErrorMessage(
        data,
        'Unable to reach Django backend. Please start the backend server.'
      )
    );
  }
  return data;
}

export async function createAIProject(payload) {
  const response = await fetch(`${API_BASE}/projects/ai-create/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });
  const data = await parseJsonSafe(response);
  if (!response.ok || !data) {
    throw new Error(
      extractErrorMessage(data, 'AI Project Generator failed to respond.')
    );
  }
  return data;
}

export async function askAIAssistant(question) {
  const response = await fetch(`${API_BASE}/projects/ai-assistant/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ question }),
  });
  const data = await parseJsonSafe(response);
  if (!response.ok || !data) {
    throw new Error(
      extractErrorMessage(data, 'AI Assistant failed to respond.')
    );
  }
  return data;
}

export async function deleteAIProject(slug) {
  const response = await fetch(
    `${API_BASE}/projects/${encodeURIComponent(slug)}/`,
    { method: 'DELETE' }
  );
  if (!response.ok && response.status !== 204) {
    const data = await parseJsonSafe(response);
    throw new Error(extractErrorMessage(data, 'Unable to delete project.'));
  }
}

export function getResumeUrl(download = false) {
  return download
    ? `${API_BASE}/resume/?download=1`
    : '/Praful_Sonwane_Resume.pdf';
}

export async function fetchCreatorChannels() {
  const response = await fetch(`${API_BASE}/creators/`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`Creators fetch failed (${response.status})`);
  }
  return response.json();
}

export async function createCreatorReel(payload) {
  const response = await fetch(`${API_BASE}/creators/reels/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });
  const data = await parseJsonSafe(response);
  if (!response.ok || !data) {
    throw new Error(extractErrorMessage(data, 'Unable to save Instagram reel URL.'));
  }
  return data;
}

export async function deleteCreatorReel(id) {
  const response = await fetch(`${API_BASE}/creators/reels/${id}/`, {
    method: 'DELETE',
  });
  if (!response.ok && response.status !== 204) {
    const data = await parseJsonSafe(response);
    throw new Error(extractErrorMessage(data, 'Unable to remove Instagram reel.'));
  }
}
