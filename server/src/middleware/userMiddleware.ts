import { Request, Response, NextFunction } from 'express';
import prisma from '@/config/database';
import { logger } from '@/config/logger';

export const verifyUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.tokenPayload) {
      return res.status(401).json({ message: 'Token not verified.' });
    }

    const email = req.tokenPayload.preferred_username || req.tokenPayload.email;
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(401).json({ message: 'User not found.' });
    }

    if (!user.active) {
      return res.status(403).json({ message: 'User account is deactivated.' });
    }

    req.user = user;
    next();
  } catch (error: any) {
    logger.error('User verification error:', error);
    res.status(500).json({
      message: 'User verification failed',
      error: error.message,
    });
  }
};

export const verifyOrCreateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.tokenPayload) {
      return res.status(401).json({ message: 'Token not verified.' });
    }

    const email = req.tokenPayload.preferred_username || req.tokenPayload.email;
    if (!email) {
      return res.status(400).json({ message: 'No valid email in token.' });
    }

    const name = (req.headers['x-user-name'] as string) || req.tokenPayload.name || null;
    const jobTitle =
      (req.headers['x-user-jobtitle'] as string) || req.tokenPayload.jobTitle || null;

    const result = await prisma.$transaction(async (prisma) => {
      // Step 1: Lock the user row with a raw query
      const users = await prisma.$queryRaw<
        Array<User>
      >`SELECT * FROM users WHERE email = ${email} FOR UPDATE`;

      let user = users[0];

      if (!user) {
        // Step 2: Create user if not found
        user = await prisma.user.create({
          data: {
            email,
            name,
            jobTitle,
            role: 'USER',
            active: true,
          },
        });
      } else {
        // Step 3: Build update data object
        const updates: any = {};

        if (name && name !== user.name) updates.name = name;
        if (jobTitle && jobTitle !== user.jobTitle) updates.jobTitle = jobTitle;

        if (!user.active) {
          updates.active = true;
          updates.deactivatedAt = null;
        }

        // Step 4: Apply updates if necessary
        if (Object.keys(updates).length > 0) {
          user = await prisma.user.update({
            where: { id: user.id },
            data: updates,
          });
        }
      }

      return user;
    });

    req.user = result;
    next();
  } catch (error: any) {
    logger.error('verifyOrCreateUser error:', error);

    if (error.code === 'P2002') {
      return res.status(409).json({ message: 'User with this email already exists.' });
    }

    res.status(500).json({ message: 'User sync failed', error: error.message });
  }
};
