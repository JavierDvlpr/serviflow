import api from './api';
import { User } from '@/types';

export const usersService = {
  async getAll(): Promise<User[]> {
    const response = await api.get<User[]>('/users/');
    return response.data;
  },

  async getMe(): Promise<User> {
    const response = await api.get<User>('/users/me/');
    return response.data;
  },

  async getTechnicians(): Promise<User[]> {
    const users = await this.getAll();
    return users.filter(user => user.role === 'TECHNICIAN');
  },

  async getById(id: number): Promise<User> {
    const response = await api.get<User>(`/users/${id}/`);
    return response.data;
  },
};
