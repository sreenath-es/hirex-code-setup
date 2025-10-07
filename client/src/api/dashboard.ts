import type { DashboardStats } from '../types';

const API_BASE = '/api/v1';

export const dashboardApi = {
  async getStats(): Promise<DashboardStats> {
    const response = await fetch(`${API_BASE}/dashboard/stats`);
    const data = await response.json();
    return data.data;
  },
};
