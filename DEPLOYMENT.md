# Deployment Guide

This guide covers different deployment strategies for ProjectHub.

## 🌐 Deployment Options

### 1. Vercel (Recommended for Frontend + API)

#### Setup
```bash
npm install -g vercel
vercel login
vercel
```

#### Configuration
Create `vercel.json`:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "client/index.html",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    },
    {
      "src": "server/index.ts",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "/server/index.ts"
    },
    {
      "src": "/(.*)",
      "dest": "/client/index.html"
    }
  ],
  "env": {
    "DATABASE_URL": "@database_url",
    "NODE_ENV": "production"
  }
}
```

### 2. Railway

#### Setup
1. Install Railway CLI: `npm install -g @railway/cli`
2. Login: `railway login`
3. Initialize: `railway init`

#### Configuration
Create `railway.toml`:
```toml
[build]
builder = "nixpacks"

[deploy]
startCommand = "npm run dev"

[variables]
NODE_ENV = "production"
```

### 3. Render

#### Setup
1. Connect your GitHub repository
2. Select "Web Service"
3. Configure build settings:
   - Build Command: `npm install && npm run build`
   - Start Command: `npm run dev`

### 4. Heroku

#### Setup
```bash
heroku create your-app-name
heroku addons:create heroku-postgresql:mini
heroku config:set NODE_ENV=production
git push heroku main
```

## 🗄️ Database Deployment

### Neon (Recommended)
1. Sign up at [Neon.tech](https://neon.tech)
2. Create a new project
3. Copy the connection string
4. Set as `DATABASE_URL` environment variable

### Supabase
1. Sign up at [Supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings > Database
4. Copy the connection string
5. Set as `DATABASE_URL` environment variable

### Railway PostgreSQL
```bash
railway add postgresql
railway variables
# Copy DATABASE_URL
```

## 🔐 Environment Variables

Set these environment variables in your deployment platform:

```env
DATABASE_URL=postgresql://user:password@host:port/database
NODE_ENV=production
```

## 🚀 Build Process

### Frontend Build
```bash
cd client
npm run build
```

### Full Application Build
```bash
npm run build
```

## 📋 Pre-deployment Checklist

- [ ] All environment variables set
- [ ] Database schema pushed (`npm run db:push`)
- [ ] Sample data seeded (optional)
- [ ] Build process tested locally
- [ ] CORS configured for production domain
- [ ] File upload directory created
- [ ] SSL certificate configured
- [ ] Error logging configured
- [ ] Performance monitoring setup

## 🔧 Production Optimizations

### 1. Enable Compression
```javascript
// server/index.ts
import compression from 'compression';
app.use(compression());
```

### 2. Security Headers
```javascript
import helmet from 'helmet';
app.use(helmet());
```

### 3. Rate Limiting
```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

### 4. Static File Serving
```javascript
// Serve uploaded files
app.use('/uploads', express.static('uploads'));
```

## 🐛 Production Troubleshooting

### Common Issues

**Database Connection**
- Verify DATABASE_URL format
- Check firewall/security group settings
- Ensure database is accessible from deployment platform

**File Uploads**
- Create uploads directory
- Set proper permissions
- Consider cloud storage (AWS S3, Cloudinary)

**Build Failures**
- Check Node.js version compatibility
- Verify all dependencies in package.json
- Clear npm cache: `npm cache clean --force`

**Performance Issues**
- Enable database connection pooling
- Implement caching (Redis)
- Optimize database queries
- Use CDN for static assets

## 📊 Monitoring

### Recommended Tools
- **Error Tracking**: Sentry, Bugsnag
- **Performance**: New Relic, DataDog
- **Uptime**: Pingdom, UptimeRobot
- **Analytics**: Google Analytics, Mixpanel

### Health Check Endpoint
```javascript
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});
```

## 🔄 CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm install
      
    - name: Run tests
      run: npm test
      
    - name: Build application
      run: npm run build
      
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v20
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.ORG_ID }}
        vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 📈 Scaling Considerations

### Database Scaling
- Connection pooling
- Read replicas
- Database sharding
- Caching layer (Redis)

### Application Scaling
- Load balancing
- Horizontal scaling
- Microservices architecture
- CDN for static assets

### File Storage Scaling
- Cloud storage (AWS S3, Google Cloud Storage)
- Image optimization
- CDN for file delivery