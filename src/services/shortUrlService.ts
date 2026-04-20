import type { ShortUrl, ShortUrlAnalytics } from '../types/shotUrl';
import { api } from './api';

export interface CreateShortUrlPayload {
  originalUrl: string;
  customAlias?: string;
  generateQrCode?: boolean;
}

export interface UpdateShortUrlPayload {
  originalUrl?: string;
  customAlias?: string;
  isActive?: boolean;
}

export async function getShortUrls(): Promise<ShortUrl[]> {
  const { data } = await api.get('/short-urls');
  return data;
}

export async function createShortUrl(
  payload: CreateShortUrlPayload
): Promise<ShortUrl> {
  const { data } = await api.post('/short-urls', payload);
  return data;
}

export async function updateShortUrl(
  id: string,
  payload: UpdateShortUrlPayload
): Promise<ShortUrl> {
  const { data } = await api.patch(`/short-urls/${id}`, payload);
  return data;
}

export async function toggleShortUrl(id: string): Promise<ShortUrl> {
  const { data } = await api.patch(`/short-urls/${id}/toggle`);
  return data;
}

export async function deleteShortUrl(id: string): Promise<{ message: string }> {
  const { data } = await api.delete(`/short-urls/${id}`);
  return data;
}

export async function getShortUrlAnalytics(
  id: string
): Promise<ShortUrlAnalytics> {
  const { data } = await api.get(`/short-urls/${id}/analytics`);
  return data;
}

export interface UpdateQrStylePayload {
  qrForegroundColor?: string;
  qrBackgroundColor?: string;
  qrLogoDataUrl?: string | null;
}

export async function updateQrStyle(
  id: string,
  payload: UpdateQrStylePayload
): Promise<ShortUrl> {
  const { data } = await api.patch(`/short-urls/${id}/qr-style`, payload);
  return data;
}