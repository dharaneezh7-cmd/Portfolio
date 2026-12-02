import api from './api';
import type { AdminUser } from '../types/portfolio';

export const loginAdmin = async (email: string, password: string): Promise<AdminUser> => {
  const { data } = await api.post('/auth/login', { email, password });
  return data.data.admin as AdminUser;
};

export const logoutAdmin = async () => {
  await api.post('/auth/logout');
};

export const getMe = async (): Promise<AdminUser | null> => {
  const { data } = await api.get('/auth/me');
  return (data.data.admin as AdminUser | null) ?? null;
};

export const getResource = async <T>(resource: string): Promise<T[]> => {
  const { data } = await api.get(`/${resource}`);
  return data.data as T[];
};

export const createResource = async <T>(resource: string, payload: unknown): Promise<T> => {
  const { data } = await api.post(`/${resource}`, payload);
  return data.data as T;
};

export const updateResource = async <T>(resource: string, id: string, payload: unknown): Promise<T> => {
  const { data } = await api.put(`/${resource}/${id}`, payload);
  return data.data as T;
};

export const deleteResource = async (resource: string, id: string): Promise<void> => {
  await api.delete(`/${resource}/${id}`);
};

export const reorderResource = async (resource: string, items: { id: string; displayOrder: number }[]) => {
  await api.put(`/${resource}/reorder`, { items });
};

export const uploadFile = async (file: File): Promise<{ url: string; path: string }> => {
  const form = new FormData();
  form.append('file', file);
  const { data } = await api.post('/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data.data;
};
