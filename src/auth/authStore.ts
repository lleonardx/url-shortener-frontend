import type { AuthResponse } from './authService';

const AUTH_KEY = 'auth';

export function saveAuth(data: AuthResponse) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(data));
}

export function getAuth(): AuthResponse | null {
  const raw = localStorage.getItem(AUTH_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function clearAuth() {
  localStorage.removeItem(AUTH_KEY);
}

export function getAccessToken() {
  return getAuth()?.accessToken || null;
}

export function getCurrentUser() {
  return getAuth()?.user || null;
}

export function isAuthenticated() {
  return !!getAccessToken();
}