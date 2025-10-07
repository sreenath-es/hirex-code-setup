import { NextFunction, Request, Response } from 'express';
import { DashboardService } from '@/services/dashboard.service';
import { BaseController } from '@/controllers/base.controller';
import { dashboardMessages } from '@/constants/messages';

export class DashboardController extends BaseController {
  constructor(private dashboardService: DashboardService) {
    super();
  }

  getDashboardStats = (req: Request, res: Response, next: NextFunction): void => {
    this.handleRequest(req, res, next, async () => {
      const stats = await this.dashboardService.getDashboardStats();
      return { message: dashboardMessages.DASHBOARD_DATA_RETRIEVED, result: stats };
    });
  };
}
