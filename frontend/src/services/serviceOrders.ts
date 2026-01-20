import api from './api';
import { ServiceOrder } from '@/types';

export const serviceOrdersService = {
  async getAll(): Promise<ServiceOrder[]> {
    const response = await api.get<ServiceOrder[]>('/service-orders/');
    return response.data;
  },

  async getById(id: number): Promise<ServiceOrder> {
    const response = await api.get<ServiceOrder>(`/service-orders/${id}/`);
    return response.data;
  },

  async create(data: Partial<ServiceOrder>): Promise<ServiceOrder> {
    const response = await api.post<ServiceOrder>('/service-orders/', data);
    return response.data;
  },

  async update(id: number, data: Partial<ServiceOrder>): Promise<ServiceOrder> {
    const response = await api.put<ServiceOrder>(`/service-orders/${id}/`, data);
    return response.data;
  },

  async patch(id: number, data: Partial<ServiceOrder>): Promise<ServiceOrder> {
    const response = await api.patch<ServiceOrder>(`/service-orders/${id}/`, data);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/service-orders/${id}/`);
  },
};
