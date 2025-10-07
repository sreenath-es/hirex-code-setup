import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class JobRequisitionService {
  async createJobRequisition(data: any, userId: string) {
    return await prisma.job_requisition.create({
      data: {
        ...data,
        createdById: userId,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async getAllJobRequisitions() {
    return await prisma.job_requisition.findMany({
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async getJobRequisitionById(id: string) {
    return await prisma.job_requisition.findUnique({
      where: { id },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async updateJobRequisition(id: string, data: any) {
    return await prisma.job_requisition.update({
      where: { id },
      data,
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async deleteJobRequisition(id: string) {
    return await prisma.job_requisition.delete({
      where: { id },
    });
  }

  async getJobRequisitionsByUserId(userId: string) {
    return await prisma.job_requisition.findMany({
      where: { createdById: userId },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
