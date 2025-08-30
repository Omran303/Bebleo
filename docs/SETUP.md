# Bebleo Setup Guide

This guide will help you set up the Bebleo application for development and production.

## Prerequisites

- Node.js 18+ and npm
- Docker and Docker Compose
- Git
- A Supabase account

## Quick Start (Recommended)

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd bebleo
```

### 2. Environment Setup

```bash
# Copy environment template
cp .env.example .env.local

# Edit the environment file with your Supabase credentials
# You'll need to set up Supabase first (see Database Setup section)
```

### 3. Start with Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/api-docs

## Manual Development Setup

If you prefer to run services individually:

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Start development server
npm run dev
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

## Database Setup

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Note down your project URL and API keys
3. Follow the detailed setup in `database/README.md`

### 2. Run Database Migrations

1. Go to your Supabase dashboard
2. Navigate to SQL Editor
3. Copy and run the contents of `database/schema.sql`
4. Optionally run `database/seed.sql` for sample data

### 3. Configure Environment Variables

Update your `.env.local` file:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here

# API Configuration
API_URL=http://localhost:8000
NEXT_PUBLIC_API_URL=http://localhost:8000

# Environment
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

## Development Workflow

### Running Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test

# Run all tests
npm run test:all
```

### Code Quality

```bash
# Lint backend
cd backend
npm run lint

# Lint frontend
cd frontend
npm run lint

# Format code
npm run format
```

### Building for Production

```bash
# Build backend
cd backend
npm run build

# Build frontend
cd frontend
npm run build

# Build Docker images
docker-compose build
```

## Deployment

### Using Docker

```bash
# Production build
docker-compose -f docker-compose.prod.yml up -d
```

### Manual Deployment

1. Build both applications
2. Set production environment variables
3. Deploy to your hosting platform
4. Ensure database is properly configured

## Troubleshooting

### Common Issues

1. **Port conflicts**: Make sure ports 3000 and 8000 are available
2. **Environment variables**: Double-check all required variables are set
3. **Database connection**: Verify Supabase credentials and network access
4. **CORS issues**: Ensure CORS_ORIGIN matches your frontend URL

### Getting Help

1. Check the logs: `docker-compose logs`
2. Verify environment variables
3. Check database connectivity
4. Review API documentation at `/api-docs`

## Development Tips

1. Use the React Query DevTools for debugging API calls
2. Check Supabase dashboard for database queries and auth issues
3. Use browser dev tools for frontend debugging
4. Monitor backend logs for API issues

## Next Steps

1. Set up your Supabase project
2. Configure authentication
3. Start developing your features
4. Write tests for new functionality
5. Deploy to production

For more detailed information, check the individual README files in each directory.
