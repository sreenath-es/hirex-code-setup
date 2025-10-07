export interface JobRequisition {
  id: string;
  title: string;
  department: string;
  location: string;
  jobType: string;
  description: string;
  requirements: string;
  salaryRange?: string;
  status: string;
  createdById: string;
  createdBy: {
    id: string;
    name: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CreateJobRequisitionData {
  title: string;
  department: string;
  location: string;
  jobType: string;
  description: string;
  requirements: string;
  salaryRange?: string;
}

export interface DashboardStats {
  totalJobs: number;
  statusCounts: Record<string, number>;
  jobsByDepartment: Array<{
    department: string;
    count: number;
  }>;
  jobsByType: Array<{
    type: string;
    count: number;
  }>;
  recentJobs: Array<{
    id: string;
    title: string;
    department: string;
    location: string;
    jobType: string;
    status: string;
    createdAt: string;
  }>;
}
