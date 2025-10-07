import type { JobRequisition, CreateJobRequisitionData } from '../types';

const API_BASE = 'http://localhost:3001/api/v1';

export const jobRequisitionsApi = {
  async getAll(): Promise<JobRequisition[]> {
    const response = await fetch(`${API_BASE}/job-requisitions`);
    const data = await response.json();
    return data.data;
  },

  async create(jobRequisition: CreateJobRequisitionData): Promise<JobRequisition> {
    const response = await fetch(`${API_BASE}/job-requisitions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(jobRequisition),
    });
    const data = await response.json();
    return data.data;
  },

  async update(id: string, updates: Partial<CreateJobRequisitionData>): Promise<JobRequisition> {
    const response = await fetch(`${API_BASE}/job-requisitions/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    });
    const data = await response.json();
    return data.data;
  },

  async delete(id: string): Promise<void> {
    await fetch(`${API_BASE}/job-requisitions/${id}`, {
      method: 'DELETE',
    });
  },
};
