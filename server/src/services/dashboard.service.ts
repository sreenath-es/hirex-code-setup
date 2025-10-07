import { logger } from '@/config/logger';
import { dashboardMessages } from '@/constants/messages';
import { AppError } from '@/utils/appError';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class DashboardService {
  constructor() {}

  // ======= Public Methods =======

  /** Get dashboard statistics */
  async getDashboardStats() {
    try {
      const totalJobs = await prisma.job_requisition.count();

      const jobsByStatus = await prisma.job_requisition.groupBy({
        by: ['status'],
        _count: {
          status: true,
        },
      });

      const statusCounts = jobsByStatus.reduce((acc, item) => {
        acc[item.status] = item._count.status;
        return acc;
      }, {} as Record<string, number>);

      const jobsByDepartment = await prisma.job_requisition.groupBy({
        by: ['department'],
        _count: {
          department: true,
        },
        orderBy: {
          _count: {
            department: 'desc',
          },
        },
        take: 5,
      });

      const jobsByType = await prisma.job_requisition.groupBy({
        by: ['jobType'],
        _count: {
          jobType: true,
        },
      });

      const recentJobs = await prisma.job_requisition.findMany({
        take: 5,
        orderBy: {
          createdAt: 'desc',
        },
        select: {
          id: true,
          title: true,
          department: true,
          location: true,
          jobType: true,
          status: true,
          createdAt: true,
        },
      });

      return {
        totalJobs,
        statusCounts,
        jobsByDepartment: jobsByDepartment.map(item => ({
          department: item.department,
          count: item._count.department,
        })),
        jobsByType: jobsByType.map(item => ({
          type: item.jobType,
          count: item._count.jobType,
        })),
        recentJobs,
      };
    } catch (error) {
      logger.error(dashboardMessages.ERROR_FETCHING_DASHBOARD_DATA + ':', error);
      throw new AppError(dashboardMessages.ERROR_FETCHING_DASHBOARD_DATA, 500, error);
    }
  }
}
