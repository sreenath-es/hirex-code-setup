import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '@/utils/apiResponse';

export abstract class BaseController {
  protected async handleRequest(
    req: Request,
    res: Response,
    next: NextFunction,
    action: () => Promise<{ result: any; message?: string; statusCode?: number }>
  ): Promise<void> {
    try {
      const { result, message, statusCode } = await action();
      ApiResponse.success(res, result, message, statusCode);
    } catch (error) {
      next(error);
    }
  }
}
