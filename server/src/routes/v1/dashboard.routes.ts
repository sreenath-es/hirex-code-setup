import { Router } from 'express';
import { requireAuth } from '@/middleware/authMiddleware';
import { DashboardController } from '@/controllers/dashboard.controller';
import { DashboardService } from '@/services/dashboard.service';

const router = Router();

const dashboardController = new DashboardController(new DashboardService());

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Endpoints for retrieving dashboard statistics
 */

/**
 * @swagger
 * /v1/dashboard/stats:
 *   get:
 *     summary: Get dashboard statistics
 *     description: |
 *       Retrieves various statistics for the dashboard.
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Successfully retrieved dashboard statistics
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get('/stats', requireAuth, dashboardController.getDashboardStats);

export default router;
