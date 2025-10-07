import { Request, Response, NextFunction } from 'express';
import { JobRequisitionService } from '@/services/jobRequisition.service';
import { ApiResponse } from '@/utils/apiResponse';
import { BaseController } from '@/controllers/base.controller';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class JobRequisitionController extends BaseController {
  constructor(private jobRequisitionService: JobRequisitionService) {
    super();
  }

  createJobRequisition = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return ApiResponse.error(res, 'User not authenticated', 401);
      }

      const jobRequisition = await this.jobRequisitionService.createJobRequisition(
        req.body,
        userId
      );
      return ApiResponse.success(res, jobRequisition, 'Job requisition created successfully', 201);
    } catch (error) {
      next(error);
    }
  };

  getAllJobRequisitions = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const jobRequisitions = await this.jobRequisitionService.getAllJobRequisitions();
      return ApiResponse.success(res, jobRequisitions, 'Job requisitions retrieved successfully');
    } catch (error) {
      next(error);
    }
  };

  getJobRequisitionById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const jobRequisition = await this.jobRequisitionService.getJobRequisitionById(id);
      
      if (!jobRequisition) {
        return ApiResponse.error(res, 'Job requisition not found', 404);
      }

      return ApiResponse.success(res, jobRequisition, 'Job requisition retrieved successfully');
    } catch (error) {
      next(error);
    }
  };

  updateJobRequisition = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const jobRequisition = await this.jobRequisitionService.updateJobRequisition(id, req.body);
      return ApiResponse.success(res, jobRequisition, 'Job requisition updated successfully');
    } catch (error) {
      next(error);
    }
  };

  deleteJobRequisition = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      await this.jobRequisitionService.deleteJobRequisition(id);
      return ApiResponse.success(res, null, 'Job requisition deleted successfully');
    } catch (error) {
      next(error);
    }
  };

  getMyJobRequisitions = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return ApiResponse.error(res, 'User not authenticated', 401);
      }

      const jobRequisitions = await this.jobRequisitionService.getJobRequisitionsByUserId(userId);
      return ApiResponse.success(res, jobRequisitions, 'Job requisitions retrieved successfully');
    } catch (error) {
      next(error);
    }
  };
}
