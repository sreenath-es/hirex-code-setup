export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isSuccess: boolean;
  public readonly details?: any;

  constructor(
    message: string,
    statusCode: number = 500,
    details?: any,
    isSuccess: boolean = false
  ) {
    super(message);
    this.statusCode = statusCode;
    this.isSuccess = isSuccess;
    this.details = details;

    Error.captureStackTrace(this, this.constructor);
  }
}

export const isAppError = (error: any): error is AppError => {
  return error instanceof AppError;
};
