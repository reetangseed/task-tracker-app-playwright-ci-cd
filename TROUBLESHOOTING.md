# Troubleshooting Guide

Common issues and solutions for ProjectHub development and deployment.

## 🚨 Database Issues

### Connection Problems

**Error**: `DATABASE_URL must be set`
```bash
# Solution: Create .env file with database URL
echo "DATABASE_URL=postgresql://username:password@localhost:5432/projecthub" > .env
```

**Error**: `getaddrinfo ENOTFOUND`
```bash
# Solution: Check your database host and port
# For local PostgreSQL:
DATABASE_URL=postgresql://postgres:password@localhost:5432/projecthub

# For Neon/Supabase, use the exact connection string provided
```

**Error**: `password authentication failed`
```bash
# Solution: Verify credentials
# 1. Check username and password in DATABASE_URL
# 2. For local PostgreSQL, reset password:
sudo -u postgres psql
\password your_username
```

**Error**: `relation "users" does not exist`
```bash
# Solution: Push database schema
npm run db:push

# If that fails, force push:
npm run db:push --force
```

**Error**: `database "projecthub" does not exist`
```sql
-- Solution: Create database manually
CREATE DATABASE projecthub;
-- Then run: npm run db:push
```

### Schema Issues

**Error**: `column "xyz" does not exist`
```bash
# Solution: Update database schema
npm run db:push

# If you changed column names, force update:
npm run db:push --force
```

**Error**: Drizzle migration conflicts
```bash
# Solution: Clear and recreate
rm -rf drizzle/
npm run db:push --force
```

## 🔧 Development Server Issues

### Port and Connection

**Error**: `EADDRINUSE: address already in use :::5000`
```bash
# Solution 1: Kill process using port 5000
lsof -ti:5000 | xargs kill -9

# Solution 2: Use different port
# Edit server/index.ts and change port
const PORT = process.env.PORT || 3000;
```

**Error**: `Cannot GET /`
```bash
# Solution: Ensure both client and server are running
npm run dev

# Check if Vite is serving the frontend correctly
# Should see logs for both Express and Vite
```

### Module Resolution

**Error**: `Cannot find module '@/components/...'`
```bash
# Solution: Verify you're in project root
pwd
# Should show your project directory

# Check if node_modules exists
ls node_modules/

# Reinstall if needed
rm -rf node_modules package-lock.json
npm install
```

**Error**: `Cannot find module 'multer'`
```bash
# Solution: Install missing dependencies
npm install multer @types/multer
```

**Error**: `Cannot find module '@shared/schema'`
```bash
# Solution: Check TypeScript path mapping in tsconfig.json
# Ensure the shared folder is properly mapped
```

## 📦 Package and Build Issues

### Installation Problems

**Error**: `npm ERR! peer dep missing`
```bash
# Solution: Install peer dependencies
npm install --legacy-peer-deps

# Or fix specific peer dependencies
npm install react@18 react-dom@18
```

**Error**: `gyp ERR! build error`
```bash
# Solution: Install build tools
# On Mac:
xcode-select --install

# On Windows:
npm install --global windows-build-tools

# On Linux:
sudo apt-get install build-essential
```

### TypeScript Errors

**Error**: `Property 'xyz' does not exist on type`
```bash
# Solution: Update type definitions
npm install @types/node @types/express @types/multer

# Clear TypeScript cache
rm -rf node_modules/.cache
```

**Error**: `Cannot find name 'Buffer'`
```bash
# Solution: Add Node types
npm install --save-dev @types/node

# Add to tsconfig.json:
{
  "compilerOptions": {
    "types": ["node"]
  }
}
```

## 🌐 Frontend Issues

### React and Vite

**Error**: `Vite: Failed to resolve import`
```bash
# Solution: Check file extensions and paths
# Ensure you're using correct import paths:
import Component from '@/components/Component'; // ✅
import Component from './components/Component'; // ❌ if using aliases
```

**Error**: `Hydration failed`
```bash
# Solution: Check for mismatched HTML between server and client
# Usually caused by dynamic content or date formatting
# Use useEffect for client-only rendering
```

**Error**: `ChunkLoadError: Loading chunk failed`
```bash
# Solution: Clear browser cache and rebuild
rm -rf dist/
npm run build
# Hard refresh browser (Ctrl+Shift+R)
```

### UI Components

**Error**: Tailwind styles not loading
```bash
# Solution: Verify Tailwind configuration
# Check tailwind.config.ts content paths:
content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"]

# Rebuild CSS
npm run dev
```

**Error**: Chart.js not rendering
```bash
# Solution: Check Chart.js installation and canvas element
npm install chart.js

# Ensure canvas element is properly mounted
# Check browser console for errors
```

## 📁 File Upload Issues

### Multer Configuration

**Error**: `ENOENT: no such file or directory, open 'uploads/...'`
```bash
# Solution: Create uploads directory
mkdir uploads
chmod 755 uploads

# Add to .gitignore to preserve structure:
uploads/*
!uploads/.gitkeep
touch uploads/.gitkeep
```

**Error**: `File too large`
```javascript
// Solution: Increase upload limit in server/routes.ts
const upload = multer({
  dest: 'uploads/',
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB instead of 10MB
  },
});
```

**Error**: `Unsupported file type`
```javascript
// Solution: Add file type to allowedTypes array
const allowedTypes = [
  'application/pdf',
  'text/plain', // Add this for .txt files
  'application/json', // Add this for .json files
  // ... other types
];
```

## 🚀 Deployment Issues

### Build Failures

**Error**: `Build failed` on deployment
```bash
# Solution: Test build locally first
npm run build

# Check for TypeScript errors
npx tsc --noEmit

# Clear cache and rebuild
rm -rf node_modules package-lock.json dist/
npm install
npm run build
```

**Error**: `Module not found` in production
```bash
# Solution: Ensure all dependencies are in package.json
npm install --save missing-package

# Move devDependencies to dependencies if needed in production
```

### Environment Variables

**Error**: App works locally but fails in production
```bash
# Solution: Check environment variables
# Ensure all required env vars are set in deployment platform:
DATABASE_URL
NODE_ENV=production

# Test with production env locally:
NODE_ENV=production npm run dev
```

**Error**: CORS errors in production
```javascript
// Solution: Configure CORS for production domain
import cors from 'cors';

app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://yourdomain.com'] 
    : true
}));
```

## 🔍 Debugging Tips

### Enable Debug Logging

```javascript
// Add to server/index.ts
if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });
}
```

### Database Query Debugging

```javascript
// Add to server/db.ts
export const db = drizzle(pool, { 
  schema,
  logger: process.env.NODE_ENV === 'development'
});
```

### Browser Debugging

```javascript
// Add to client for debugging React Query
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

// In App.tsx
{process.env.NODE_ENV === 'development' && <ReactQueryDevtools />}
```

## 📞 Getting Help

### Check These First
1. **Browser Console**: Look for JavaScript errors
2. **Network Tab**: Check API request/response
3. **Server Logs**: Check Express console output
4. **Database Logs**: Check PostgreSQL logs

### Create Bug Report
Include:
- Operating system and version
- Node.js version (`node --version`)
- npm version (`npm --version`)
- Database type and version
- Full error message and stack trace
- Steps to reproduce
- Expected vs actual behavior

### Useful Commands for Debugging
```bash
# Check Node.js version
node --version

# Check npm version and installed packages
npm --version
npm list

# Check PostgreSQL connection
psql $DATABASE_URL -c "SELECT version();"

# Check environment variables
printenv | grep DATABASE_URL

# Check port usage
lsof -i :5000

# Clear all caches
npm cache clean --force
rm -rf node_modules package-lock.json
rm -rf dist/
npm install
```