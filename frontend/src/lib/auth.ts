import { apiFetch } from './api';
import { tokenStorage } from './storage';

export type AuthUser = {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role?: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: string;
};

type AuthResponse = {
  access_token: string;
  refresh_token: string;
  user: AuthUser;
};

export async function login(req: LoginRequest): Promise<AuthUser> {
  const data = await apiFetch<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(req),
    skipAuth: true,
  });

  tokenStorage.setTokens({
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
  });

  return data.user;
}

export async function register(req: RegisterRequest): Promise<AuthUser> {
  const data = await apiFetch<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(req),
    skipAuth: true,
  });

  tokenStorage.setTokens({
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
  });

  return data.user;
}

export async function getMe(): Promise<AuthUser> {
  return apiFetch<AuthUser>('/users/me', {
    method: 'GET',
  });
}

export function logout() {
  tokenStorage.clear();
}
