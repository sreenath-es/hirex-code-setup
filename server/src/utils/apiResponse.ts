import { Response } from 'express';

export class ApiResponse {
  static success(
    res: Response,
    data: any = null,
    message: string = 'Success',
    statusCode: number = 200,
    extra: Record<string, any> = {}
  ): void {
    res.status(statusCode).json({
      success: true,
      message,
      data,
      ...extra,
    });
  }

  static error(res: Response, message: string, statusCode: number = 400): void {
    res.status(statusCode).json({
      success: false,
      message,
      ...(process.env.NODE_ENV === 'development' && {
        stack: new Error().stack,
      }),
    });
  }
}
