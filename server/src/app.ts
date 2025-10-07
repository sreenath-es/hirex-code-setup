import express from 'express';
import { ENV } from '@/config/env';
import { errorHandler } from '@/middleware/errorHandler';
import { setupSecurityHeaders } from '@/middleware/securityHeaders';
import { apiLimiter } from '@/middleware/rateLimiter';
import cors from 'cors';
import { requestId } from '@/middleware/requestId';
import { loggingMiddleware } from '@/middleware/loggingMiddleware';
import { compressionMiddleware } from '@/middleware/performanceMiddleware';
import { ErrorMonitoringService } from '@/services/errorMonitoring.service';
import { ErrorRequestHandler } from 'express';
import swaggerUi from 'swagger-ui-express';
import { specs } from '@/docs/swagger';
import { notFoundHandler } from '@/middleware/notFound';
import routeV1 from '@/routes/v1';

const app = express();

// Initialize error monitoring
ErrorMonitoringService.getInstance();

const setupMiddleware = (app: express.Application) => {
  // Security
  app.use(requestId);
  setupSecurityHeaders(app as express.Express);
  app.use(cors({ origin: ENV.FRONTEND_URLS, credentials: true }));

  // Performance
  app.use(compressionMiddleware);
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Monitoring
  app.use(loggingMiddleware);

  // Rate Limiting
  app.use('/api', apiLimiter);
};

setupMiddleware(app);

// Routes
// API v1 routes
app.use('/api/v1', routeV1);

const swaggerOptions = {
  explorer: true,
  swaggerOptions: {
    persistAuthorization: true,
    displayRequestDuration: true,
    docExpansion: 'none',
    filter: true,
    showExtensions: true,
    showCommonExtensions: true,
    tryItOutEnabled: true,
  },
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'HireX - API Documentation',
};

// Add Swagger documentation route at root level
if (ENV.NODE_ENV !== 'production') {
  app.use('/api-docs', swaggerUi.serve);
  app.get('/api-docs', swaggerUi.setup(specs, swaggerOptions));
}

const errorMiddleware: ErrorRequestHandler = (err, req, res, next) => {
  return errorHandler(err, req, res, next);
};

app.use(errorMiddleware);

app.use(notFoundHandler);

export default app;
