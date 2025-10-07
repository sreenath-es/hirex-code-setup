import { Request, Response, NextFunction } from 'express';
import jwt, { JwtHeader, JwtPayload } from 'jsonwebtoken';
import { logger } from '@/config/logger';
import { ENV } from '@/config/env';
import JwksRsa, { JwksClient } from 'jwks-rsa';
import { ApiResponse } from '@/utils/apiResponse';

const jwksClient: JwksClient = JwksRsa({
  jwksUri: `${ENV.MSAL_AUTHORITY}/discovery/v2.0/keys`,
});

const getKey = async (header: JwtHeader): Promise<string> => {
  const key = await jwksClient.getSigningKey(header.kid as string);
  return key.getPublicKey();
};

export const requireAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      ApiResponse.error(res, 'No token provided.', 401);
      return;
    }

    const token = authHeader.split(' ')[1];
    const decodedHeader = jwt.decode(token, { complete: true }) as { header: JwtHeader } | null;

    if (!decodedHeader) {
      ApiResponse.error(res, 'Invalid token format.', 401);
      return;
    }

    const publicKey = await getKey(decodedHeader.header);
    const decoded = jwt.verify(token, publicKey, {
      algorithms: ['RS256'],
      audience: process.env.AZURE_CLIENT_ID,
      issuer: `https://login.microsoftonline.com/${process.env.AZURE_TENANT_ID}/v2.0`,
    }) as JwtPayload;

    if (decoded.exp && decoded.exp * 1000 < Date.now()) {
      ApiResponse.error(res, 'Token expired.', 401);
      return;
    }
    req.tokenPayload = decoded as TokenPayload;
    next();
  } catch (error: any) {
    logger.warn({
      message: 'Authentication failed',
      context: 'AuthMiddleware.requireAuth',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
    ApiResponse.error(res, 'Authentication failed', 401);
  }
};

// Role restriction middleware remains the same
// export const restrictTo = (...roles: string[]) => {
//   return (req: Request, res: Response, next: NextFunction) => {
//     if (!roles.includes((req as any).user.role)) {
//       return res.status(403).json({
//         error: "Insufficient permissions",
//       });
//     }
//     next();
//   };
// };
