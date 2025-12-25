import { tokenStorage } from './storage';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api';

type FetchOptions = RequestInit & {
  skipAuth?: boolean;
};

let refreshing: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = tokenStorage.getRefreshToken();
  if (!refreshToken) return null;

  try {
    const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${refreshToken}`,
      },
    });

    if (!res.ok) return null;
    const data = (await res.json()) as { access_token?: string };

    if (!data.access_token) return null;

    tokenStorage.setTokens({
      accessToken: data.access_token,
      refreshToken,
    });

    return data.access_token;
  } catch {
    return null;
  }
}

export async function apiFetch<T>(path: string, options: FetchOptions = {}): Promise<T> {
  const { skipAuth, headers, ...rest } = options;

  const accessToken = skipAuth ? null : tokenStorage.getAccessToken();

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(headers ?? {}),
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
  });

  if (res.status !== 401 || skipAuth) {
    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(text || `Request failed: ${res.status}`);
    }
    return (await res.json()) as T;
  }

  // 401 - attempt refresh and retry once
  if (!refreshing) {
    refreshing = refreshAccessToken().finally(() => {
      refreshing = null;
    });
  }

  const newAccessToken = await refreshing;
  if (!newAccessToken) {
    tokenStorage.clear();
    const text = await res.text().catch(() => '');
    throw new Error(text || 'Unauthorized');
  }

  const retryRes = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(headers ?? {}),
      Authorization: `Bearer ${newAccessToken}`,
    },
  });

  if (!retryRes.ok) {
    const text = await retryRes.text().catch(() => '');
    throw new Error(text || `Request failed: ${retryRes.status}`);
  }

  return (await retryRes.json()) as T;
}
