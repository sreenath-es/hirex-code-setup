import { z } from 'zod';

export const createJobRequisitionSchema = z.object({
  body: z.object({
    title: z.string().min(1).max(200),
    department: z.string().min(1).max(100),
    location: z.string().min(1).max(100),
    jobType: z.string().min(1).max(50),
    description: z.string().min(1),
    requirements: z.string().min(1),
    salaryRange: z.string().max(100).optional(),
  }),
});

export const updateJobRequisitionSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
  body: z.object({
    title: z.string().min(1).max(200).optional(),
    department: z.string().min(1).max(100).optional(),
    location: z.string().min(1).max(100).optional(),
    jobType: z.string().min(1).max(50).optional(),
    description: z.string().min(1).optional(),
    requirements: z.string().min(1).optional(),
    salaryRange: z.string().max(100).optional(),
    status: z.enum(['DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'REJECTED', 'OPEN', 'CLOSED', 'FILLED', 'CANCELLED']).optional(),
  }),
});

export const getJobRequisitionSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
});

export const deleteJobRequisitionSchema = z.object({
  params: z.object({
    id: z.string().uuid(),
  }),
});
