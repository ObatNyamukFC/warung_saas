# Deployment Guide

Complete guide for deploying the Business Intelligence Platform to production.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Deployment Options](#deployment-options)
4. [CI/CD Pipeline](#cicd-pipeline)
5. [Monitoring & Maintenance](#monitoring--maintenance)

## Prerequisites

### Required Tools
- Node.js 18+ and pnpm 8+
- Docker and Docker Compose (for containerized deployment)
- Git for version control
- Cloud provider account (Vercel, AWS, GCP, or Azure)

### Required Services
- PostgreSQL or SQLite database
- Redis for caching and sessions
- Email service (SendGrid, Mailgun, etc.)
- Google Maps API key
- Google Places API key
- Storage service (AWS S3, Cloudinary, etc.)

## Environment Setup

### 1. Clone and Install

```bash
git clone <repository-url>
cd business-intelligence-platform
pnpm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp apps/web/.env.example apps/web/.env
```

**Critical Variables:**
- `NEXT_PUBLIC_API_URL` - Your API endpoint
- `DATABASE_URL` - Database connection string
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` - Google Maps API key
- `NEXT_PUBLIC_GOOGLE_PLACES_API_KEY` - Google Places API key
- `NEXT_PUBLIC_JWT_SECRET` - Strong secret for JWT tokens
- `EMAIL_SERVICE_API_KEY` - Email service credentials

### 3. Database Setup

```bash
# Run migrations
pnpm db:migrate

# Seed initial data (optional)
pnpm db:seed
```

## Deployment Options

### Option 1: Vercel (Recommended for Next.js)

**Advantages:**
- Zero-config deployment
- Automatic HTTPS
- Global CDN
- Serverless functions
- Preview deployments for PRs

**Steps:**

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Login and deploy:
```bash
vercel login
vercel --prod
```

3. Configure environment variables in Vercel dashboard

4. Set up GitHub integration for automatic deployments

**Vercel Configuration** (`vercel.json`):
```json
{
  "buildCommand": "pnpm build --filter=web",
  "outputDirectory": "apps/web/.next",
  "framework": "nextjs",
  "regions": ["sin1", "hnd1"],
  "env": {
    "NEXT_PUBLIC_API_URL": "@api-url",
    "DATABASE_URL": "@database-url"
  }
}
```

### Option 2: Docker Deployment

**Advantages:**
- Consistent environment
- Easy scaling
- Works on any cloud provider
- Full control over infrastructure

**Steps:**

1. Build Docker image:
```bash
docker build -t bip-web -f apps/web/Dockerfile .
```

2. Run with Docker Compose:
```bash
cd apps/web
docker-compose up -d
```

3. Access application at `http://localhost:3000`

**Production Docker Compose:**
```yaml
version: '3.8'
services:
  web:
    image: bip-web:latest
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=${DATABASE_URL}
      - REDIS_URL=redis://redis:6379
    depends_on:
      - redis
      - postgres
    restart: always

  redis:
    image: redis:7-alpine
    volumes:
      - redis-data:/data
    restart: always

  postgres:
    image: postgres:15-alpine
    environment:
      - POSTGRES_DB=bip
      - POSTGRES_USER=${DB_USER}
      - POSTGRES_PASSWORD=${DB_PASSWORD}
    volumes:
      - postgres-data:/var/lib/postgresql/data
    restart: always

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - web
    restart: always

volumes:
  redis-data:
  postgres-data:
```

### Option 3: AWS Deployment

**Using AWS Elastic Beanstalk:**

1. Install EB CLI:
```bash
pip install awsebcli
```

2. Initialize EB:
```bash
eb init -p docker bip-platform
```

3. Create environment:
```bash
eb create production
```

4. Deploy:
```bash
eb deploy
```

**Using AWS ECS (Fargate):**

1. Push image to ECR:
```bash
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.us-east-1.amazonaws.com
docker tag bip-web:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/bip-web:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/bip-web:latest
```

2. Create ECS task definition and service via AWS Console or CLI

### Option 4: Google Cloud Platform

**Using Cloud Run:**

1. Build and push to GCR:
```bash
gcloud builds submit --tag gcr.io/PROJECT-ID/bip-web
```

2. Deploy to Cloud Run:
```bash
gcloud run deploy bip-web \
  --image gcr.io/PROJECT-ID/bip-web \
  --platform managed \
  --region asia-southeast1 \
  --allow-unauthenticated
```

## CI/CD Pipeline

### GitHub Actions Workflow

The project includes a complete CI/CD pipeline (`.github/workflows/ci.yml`):

**Pipeline Stages:**

1. **Lint** - Code quality checks
2. **Type Check** - TypeScript validation
3. **Unit Tests** - Jest tests with coverage
4. **E2E Tests** - Playwright end-to-end tests
5. **Build** - Production build
6. **Deploy Preview** - Deploy PR previews
7. **Deploy Production** - Deploy to production on main branch

**Required Secrets:**

Configure these in GitHub repository settings:

- `VERCEL_TOKEN` - Vercel deployment token
- `VERCEL_ORG_ID` - Vercel organization ID
- `VERCEL_PROJECT_ID` - Vercel project ID
- `CODECOV_TOKEN` - Code coverage reporting

### Manual Deployment

```bash
# Build for production
pnpm build

# Start production server
pnpm start

# Or use PM2 for process management
pm2 start npm --name "bip-web" -- start
pm2 save
pm2 startup
```

## Performance Optimization

### 1. Enable Caching

Configure Redis for caching:
```typescript
// apps/web/src/lib/cache.ts
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL);

export async function getCached<T>(key: string): Promise<T | null> {
  const cached = await redis.get(key);
  return cached ? JSON.parse(cached) : null;
}

export async function setCache(key: string, value: any, ttl = 3600) {
  await redis.setex(key, ttl, JSON.stringify(value));
}
```

### 2. Enable Compression

Add to `next.config.js`:
```javascript
module.exports = {
  compress: true,
  // ... other config
};
```

### 3. Optimize Images

Use Next.js Image component:
```tsx
import Image from 'next/image';

<Image
  src="/image.jpg"
  width={800}
  height={600}
  alt="Description"
  priority
/>
```

### 4. Enable PWA

The app is already configured as a PWA. Ensure service worker is registered:
```typescript
// apps/web/src/app/layout.tsx
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js');
}
```

## Monitoring & Maintenance

### 1. Error Tracking (Sentry)

```bash
npm install @sentry/nextjs
```

Configure in `sentry.client.config.js`:
```javascript
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
});
```

### 2. Analytics (Google Analytics)

Already configured in the app. Ensure `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set.

### 3. Health Checks

Create health check endpoint:
```typescript
// apps/web/src/app/api/health/route.ts
export async function GET() {
  return Response.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
}
```

### 4. Logging

Use structured logging:
```typescript
import pino from 'pino';

const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
});

logger.info({ userId: 123 }, 'User logged in');
logger.error({ err }, 'Error occurred');
```

### 5. Database Backups

**Automated backups:**
```bash
# Daily backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump $DATABASE_URL > backup_$DATE.sql
aws s3 cp backup_$DATE.sql s3://backups/
```

### 6. Monitoring Dashboard

Recommended tools:
- **Vercel Analytics** - Built-in for Vercel deployments
- **Datadog** - Comprehensive monitoring
- **New Relic** - Application performance monitoring
- **Grafana + Prometheus** - Self-hosted monitoring

## Security Checklist

- [ ] Enable HTTPS/SSL certificates
- [ ] Configure CORS properly
- [ ] Set secure HTTP headers
- [ ] Enable rate limiting
- [ ] Implement CSP (Content Security Policy)
- [ ] Regular security audits (`pnpm audit`)
- [ ] Keep dependencies updated
- [ ] Use environment variables for secrets
- [ ] Enable 2FA for deployment accounts
- [ ] Regular database backups
- [ ] Monitor for suspicious activity

## Scaling Strategies

### Horizontal Scaling

1. **Load Balancer**: Use Nginx or cloud load balancer
2. **Multiple Instances**: Run multiple app instances
3. **Database Replication**: Master-slave setup
4. **CDN**: Use Cloudflare or AWS CloudFront

### Vertical Scaling

1. Increase server resources (CPU, RAM)
2. Optimize database queries
3. Implement caching strategies
4. Use database connection pooling

## Rollback Procedure

### Vercel
```bash
vercel rollback
```

### Docker
```bash
docker-compose down
docker-compose up -d --build <previous-version>
```

### Manual
```bash
git revert <commit-hash>
git push origin main
```

## Troubleshooting

### Common Issues

**Build Failures:**
- Check Node.js version (18+)
- Clear cache: `pnpm store prune`
- Verify environment variables

**Database Connection:**
- Check DATABASE_URL format
- Verify network connectivity
- Check firewall rules

**Performance Issues:**
- Enable Redis caching
- Optimize database queries
- Check server resources
- Review application logs

## Support

For deployment issues:
- Check documentation: `/docs`
- Review logs: `pnpm logs`
- Contact support: support@yourdomain.com

## Next Steps

After deployment:
1. Configure custom domain
2. Set up SSL certificates
3. Configure email service
4. Enable monitoring
5. Set up automated backups
6. Configure CDN
7. Perform load testing
8. Set up staging environment

---

**Last Updated:** 2024-01-15
**Version:** 1.0.0