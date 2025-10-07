import { Router } from 'express';

declare global {
  type Route = {
    path: string;
    route: Router;
  };

  type TokenPayload = {
    preferred_username?: string;
    email?: string;
    name?: string;
    jobTitle?: string;
  };

  type User = {
    id: string;
    email: string;
    name?: string | null;
    jobTitle?: string | null;
    role: string;
    active: boolean;
    deactivatedAt?: Date | null;
    createdAt: Date;
    updatedAt: Date;
  };

  namespace Express {
    interface Request {
      tokenPayload?: TokenPayload;
      user?: User;
    }
  }

  type SortOrder = 'asc' | 'desc';
}
