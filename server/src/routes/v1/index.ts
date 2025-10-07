import express, { Router } from 'express';
import dashboardRoutes from '@/routes/v1/dashboard.routes';
import healthRoutes from '@/routes/v1/health.routes';

const router: Router = express.Router();

// API V1 Routes
const routes: Route[] = [
  { path: '/dashboard', route: dashboardRoutes },
  { path: '/health', route: healthRoutes },
];

/**
 * Register Routes Utility Function
 * @param {Route[]} routes - Array of routes to register
 */
const registerRoutes = (routes: Route[]): void => {
  routes.forEach(({ path, route }) => router.use(path, route));
};

// Register API V1 Routes
registerRoutes(routes);

export default router;
