# Bebleo Deployment Guide

This guide covers deploying Bebleo to various platforms and environments.

## Prerequisites

- Docker and Docker Compose
- A Supabase project set up
- Domain name (for production)
- SSL certificates (for HTTPS)

## Environment Variables

Create a `.env.production` file with the following variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_production_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_supabase_anon_key
SUPABASE_URL=your_production_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_production_service_role_key

# JWT Configuration
JWT_SECRET=your_strong_jwt_secret

# API Configuration
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
CORS_ORIGIN=https://yourdomain.com

# Environment
NODE_ENV=production
```

## Docker Deployment

### 1. Production Build

```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Start services
docker-compose -f docker-compose.prod.yml up -d

# View logs
docker-compose -f docker-compose.prod.yml logs -f
```

### 2. Health Checks

```bash
# Check backend health
curl http://localhost:8000/health

# Check frontend
curl http://localhost:3000
```

## Cloud Platform Deployment

### Vercel (Frontend)

1. **Connect Repository**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Deploy
   cd frontend
   vercel --prod
   ```

2. **Environment Variables**
   - Add all `NEXT_PUBLIC_*` variables in Vercel dashboard
   - Set build command: `npm run build`
   - Set output directory: `.next`

### Railway/Render (Backend)

1. **Connect Repository**
   - Link your GitHub repository
   - Select the `backend` directory

2. **Configuration**
   - Build command: `npm run build`
   - Start command: `npm start`
   - Add all environment variables

### DigitalOcean App Platform

1. **App Spec Configuration**
   ```yaml
   name: bebleo
   services:
   - name: backend
     source_dir: /backend
     github:
       repo: your-username/bebleo
       branch: main
     run_command: npm start
     environment_slug: node-js
     instance_count: 1
     instance_size_slug: basic-xxs
     envs:
     - key: NODE_ENV
       value: production
     - key: SUPABASE_URL
       value: your_supabase_url
   
   - name: frontend
     source_dir: /frontend
     github:
       repo: your-username/bebleo
       branch: main
     run_command: npm start
     environment_slug: node-js
     instance_count: 1
     instance_size_slug: basic-xxs
   ```

## VPS Deployment

### 1. Server Setup

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### 2. Application Deployment

```bash
# Clone repository
git clone https://github.com/your-username/bebleo.git
cd bebleo

# Set up environment
cp .env.example .env.production
# Edit .env.production with your values

# Deploy
docker-compose -f docker-compose.prod.yml up -d
```

### 3. Nginx Configuration (Optional)

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /etc/ssl/certs/yourdomain.com.crt;
    ssl_certificate_key /etc/ssl/private/yourdomain.com.key;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    location /api {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Database Migration

### Production Database Setup

1. **Create Production Supabase Project**
   - Go to Supabase dashboard
   - Create new project for production
   - Note the new URLs and keys

2. **Run Migrations**
   - Copy `database/schema.sql` to Supabase SQL editor
   - Execute the schema creation
   - Do NOT run seed data in production

3. **Update Environment Variables**
   - Update all production environment files
   - Restart services

## Monitoring and Maintenance

### 1. Health Monitoring

```bash
# Check service status
docker-compose -f docker-compose.prod.yml ps

# View logs
docker-compose -f docker-compose.prod.yml logs -f backend
docker-compose -f docker-compose.prod.yml logs -f frontend
```

### 2. Backup Strategy

```bash
# Database backup (via Supabase dashboard)
# - Go to Settings > Database
# - Download backup or set up automated backups

# Application backup
tar -czf bebleo-backup-$(date +%Y%m%d).tar.gz /path/to/bebleo
```

### 3. Updates

```bash
# Pull latest changes
git pull origin main

# Rebuild and restart
docker-compose -f docker-compose.prod.yml build
docker-compose -f docker-compose.prod.yml up -d
```

## Security Considerations

1. **Environment Variables**
   - Never commit `.env` files
   - Use strong, unique secrets
   - Rotate keys regularly

2. **HTTPS**
   - Always use HTTPS in production
   - Set up SSL certificates
   - Configure HSTS headers

3. **Database Security**
   - Use Row Level Security (RLS)
   - Regular security updates
   - Monitor access logs

4. **Rate Limiting**
   - Configure appropriate rate limits
   - Monitor for abuse
   - Set up alerts

## Troubleshooting

### Common Issues

1. **Container Won't Start**
   ```bash
   # Check logs
   docker-compose -f docker-compose.prod.yml logs service-name
   
   # Check environment variables
   docker-compose -f docker-compose.prod.yml config
   ```

2. **Database Connection Issues**
   - Verify Supabase URLs and keys
   - Check network connectivity
   - Verify RLS policies

3. **CORS Errors**
   - Check CORS_ORIGIN environment variable
   - Verify frontend URL matches

### Performance Optimization

1. **Frontend**
   - Enable Next.js static optimization
   - Configure CDN for assets
   - Implement caching strategies

2. **Backend**
   - Enable compression
   - Configure database connection pooling
   - Implement Redis caching (optional)

3. **Database**
   - Monitor query performance
   - Optimize indexes
   - Set up read replicas if needed
