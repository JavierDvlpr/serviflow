import api from './api';
import { Expense } from '@/types';

export const expensesService = {
  async getAll(): Promise<Expense[]> {
    const response = await api.get<Expense[]>('/expenses/');
    return response.data;
  },

  async getById(id: number): Promise<Expense> {
    const response = await api.get<Expense>(`/expenses/${id}/`);
    return response.data;
  },

  async create(data: Partial<Expense>): Promise<Expense> {
    const response = await api.post<Expense>('/expenses/', data);
    return response.data;
  },

  async update(id: number, data: Partial<Expense>): Promise<Expense> {
    const response = await api.put<Expense>(`/expenses/${id}/`, data);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/expenses/${id}/`);
  },
};
