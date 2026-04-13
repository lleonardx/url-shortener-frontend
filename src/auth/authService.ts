import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export interface AuthResponse {
  accessToken: string;
  user: {
    _id: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
  };
}

export async function login(payload: {
  email: string;
  password: string;
}) {
  const { data } = await axios.post<AuthResponse>(`${API}/auth/login`, payload);
  return data;
}

export async function register(payload: {
  name: string;
  email: string;
  password: string;
}) {
  const { data } = await axios.post<AuthResponse>(`${API}/auth/register`, payload);
  return data;
}

export async function getMe(token: string) {
  const { data } = await axios.get(`${API}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return data;
}