# HireX - Internal Job Requisition Portal

## Overview
HireX is an internal job requisition portal built with React (frontend) and Express/Node.js (backend). The application uses PostgreSQL for data persistence and includes Azure AD/MSAL for authentication.

## Project Status
- **Current State**: Development environment fully configured and running
- **Last Updated**: October 7, 2025
- **Database**: PostgreSQL with Prisma ORM

## Recent Changes
- October 7, 2025: Initial Replit environment setup completed
  - Configured development database with PostgreSQL
  - Created .env file with proper configuration
  - Set up both frontend and backend workflows
  - Created sample users for testing
  - Configured deployment settings for production

## Project Architecture

### Frontend
- **Framework**: React 19.1.1 with TypeScript
- **Build Tool**: Vite 7.1.9
- **Port**: 5000
- **Location**: `/client` directory

### Backend
- **Framework**: Express 4.21.0 with TypeScript
- **Database**: Prisma + PostgreSQL
- **Port**: 3001
- **Location**: `/server` directory
- **API Routes**: `/api/v1/*`
- **Documentation**: Available at `/api-docs` (development only)

### Database
- **Type**: PostgreSQL (Replit-hosted)
- **ORM**: Prisma 6.0.0
- **Migrations**: Located in `/server/prisma/migrations`

## Sample Data
Three sample users have been created for testing:
- **Admin User**: admin@hirex.com (Password: Password123!)
- **Regular User**: user@hirex.com (Password: Password123!)
- **HR Manager**: hr.manager@hirex.com (Password: Password123!)

## Environment Configuration

### Server Environment Variables (.env)
- `NODE_ENV`: development
- `PORT`: 3001
- `POSTGRESQL_DATABASE_URL`: PostgreSQL connection string
- `FRONTEND_URLS`: Frontend URL(s) for CORS
- `MSAL_AUTHORITY`, `AZURE_TENANT_ID`, `AZURE_CLIENT_ID`: Azure AD authentication (placeholders - update with real credentials)

### Important Notes
- Azure AD/MSAL credentials are currently placeholders (all zeros UUID)
- To enable actual authentication, update the Azure credentials in `.env`
- Database is automatically provisioned by Replit

## Available Scripts

### Server
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Run production server
- `npm run migrate:dev` - Run database migrations
- `npm run seed:dev` - Seed development database

### Client
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Deployment Configuration
- **Type**: Autoscale
- **Build**: Builds both client and server
- **Run**: Starts both backend API and frontend preview server

## Development Workflow
1. Both frontend and backend run concurrently via workflows
2. Frontend accessible on port 5000 (main preview)
3. Backend API accessible on port 3001
4. Hot Module Replacement (HMR) enabled for rapid development

## Key Features (Planned)
- Job Requisition Management
- User Authentication (Azure AD)
- Dashboard with Statistics
- Email Notifications (verification, password reset)
- Role-based Access Control (ADMIN, USER)

## Job Requisition Statuses
- DRAFT
- PENDING_APPROVAL
- APPROVED
- REJECTED
- OPEN
- CLOSED
- FILLED
- CANCELLED
