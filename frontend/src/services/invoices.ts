import api from './api';
import { Invoice } from '@/types';

export const invoicesService = {
  async getAll(): Promise<Invoice[]> {
    const response = await api.get<Invoice[]>('/invoices/');
    return response.data;
  },

  async getById(id: number): Promise<Invoice> {
    const response = await api.get<Invoice>(`/invoices/${id}/`);
    return response.data;
  },

  async create(data: Partial<Invoice>): Promise<Invoice> {
    const response = await api.post<Invoice>('/invoices/', data);
    return response.data;
  },

  async update(id: number, data: Partial<Invoice>): Promise<Invoice> {
    const response = await api.put<Invoice>(`/invoices/${id}/`, data);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/invoices/${id}/`);
  },
};
