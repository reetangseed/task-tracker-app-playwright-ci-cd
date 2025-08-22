# ProjectHub - Project Management Dashboard

A modern, full-stack project management application built with React, Express.js, and PostgreSQL. Features real-time project tracking, task management, team collaboration, and file uploads.

![ProjectHub Dashboard](https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600)

## 🚀 Features

- **Project Management**: Create and track multiple projects with progress monitoring
- **Task Management**: Assign tasks with priority levels and due dates
- **Team Collaboration**: Manage team members and project assignments
- **Real-time Activity Feed**: Track all project activities and updates
- **File Upload**: Drag & drop file uploads with support for documents and images
- **Interactive Dashboard**: Charts and statistics for project insights
- **Responsive Design**: Mobile-first design that works on all devices
- **Test Automation Ready**: All interactive elements have data-testid attributes for automated testing

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Shadcn/ui** component library
- **TanStack Query** for server state management
- **Wouter** for routing
- **Chart.js** for data visualization

### Backend
- **Express.js** with TypeScript
- **Drizzle ORM** for database operations
- **PostgreSQL** database
- **Multer** for file uploads
- **Neon** serverless PostgreSQL adapter

## 📋 Prerequisites

Before running this project locally, ensure you have:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **PostgreSQL** database (local or cloud)

## 🚀 Local Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd projecthub
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env` file in the root directory:

```env
# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/projecthub
PGHOST=localhost
PGPORT=5432
PGUSER=your_username
PGPASSWORD=your_password
PGDATABASE=projecthub

# Development
NODE_ENV=development
```

### 4. Database Setup

#### Option A: Local PostgreSQL
1. Install PostgreSQL locally
2. Create a database named `projecthub`
3. Update the DATABASE_URL in your `.env` file

#### Option B: Cloud Database (Recommended)
1. Sign up for a free PostgreSQL service (Neon, Supabase, etc.)
2. Copy the connection string to your `.env` file

### 5. Initialize Database Schema

```bash
npm run db:push
```

### 6. Seed Sample Data (Optional)

The application includes sample data that gets automatically inserted. If you want to reset the data:

```bash
npm run db:push --force
```

Then run the application and the sample data will be recreated.

### 7. Start Development Server

```bash
npm run dev
```

The application will be available at: `http://localhost:5000`

## 📁 Project Structure

```
projecthub/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   └── ui/        # Shadcn/ui components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utility functions
│   │   └── pages/         # Page components
│   └── index.html
├── server/                # Backend Express application
│   ├── db.ts             # Database connection
│   ├── routes.ts         # API routes
│   ├── storage.ts        # Data access layer
│   └── index.ts          # Server entry point
├── shared/                # Shared types and schemas
│   └── schema.ts         # Database schema and types
├── uploads/              # File upload directory
└── package.json
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run db:push` - Push database schema changes
- `npm run db:push --force` - Force push schema (resets data)

## 📊 API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project by ID
- `PATCH /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create new task
- `GET /api/tasks/:id` - Get task by ID
- `PATCH /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Files
- `GET /api/files` - Get all files
- `POST /api/files/upload` - Upload file
- `DELETE /api/files/:id` - Delete file

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/activities` - Get recent activities

## 🚨 Common Errors & Troubleshooting

### Database Connection Issues

**Error**: `Cannot find package '@neondatabase/serverless'`
```bash
npm install @neondatabase/serverless ws
```

**Error**: `DATABASE_URL must be set`
- Ensure your `.env` file exists and contains the DATABASE_URL
- Check that the database connection string is valid
- Verify your database is running and accessible

**Error**: `relation "users" does not exist`
```bash
npm run db:push
```

### Development Server Issues

**Error**: `Port 5000 is already in use`
- Stop any other applications using port 5000
- Or change the port in `server/index.ts`

**Error**: `Cannot find module 'multer'`
```bash
npm install multer @types/multer
```

### File Upload Issues

**Error**: `ENOENT: no such file or directory, open 'uploads/...'`
```bash
mkdir uploads
```

**Error**: `File type not allowed`
- Check that you're uploading supported file types:
  - Documents: PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX
  - Images: JPG, JPEG, PNG, GIF, SVG
- Maximum file size: 10MB

### Build Issues

**Error**: `Cannot resolve module '@/components/...'`
- Ensure you're running from the project root directory
- Check that all dependencies are installed: `npm install`

**Error**: TypeScript compilation errors
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Browser Issues

**Error**: Charts not displaying
- Ensure Chart.js is installed: `npm install chart.js`
- Check browser console for JavaScript errors

**Error**: Styles not loading
- Clear browser cache
- Check that Tailwind CSS is properly configured

## 🧪 Testing

The application is built with test automation in mind. All interactive elements include `data-testid` attributes:

### Example Test IDs
- `search-input` - Main search input
- `create-new` - Create new button
- `project-card` - Project cards
- `task-checkbox` - Task completion checkboxes
- `file-upload-area` - File upload zone

### Playwright Test Example
```javascript
// Example test
await page.click('[data-testid="create-new"]');
await page.fill('[data-testid="search-input"]', 'test project');
await page.check('[data-testid="task-checkbox"]');
```

## 🌐 Deployment

### Production Build
```bash
npm run build
```

### Environment Variables for Production
```env
NODE_ENV=production
DATABASE_URL=your_production_database_url
```

### Recommended Deployment Platforms
- **Vercel** - Easy deployment with automatic builds
- **Railway** - Full-stack deployment with database
- **Render** - Free tier available with PostgreSQL
- **Heroku** - Traditional PaaS deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -m 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🔗 Links

- [Live Demo](https://your-demo-url.com)
- [API Documentation](https://your-api-docs.com)
- [Bug Reports](https://github.com/your-username/projecthub/issues)

## 📧 Support

If you encounter any issues not covered in this README, please:

1. Check the [Issues](https://github.com/your-username/projecthub/issues) page
2. Create a new issue with detailed information about your problem
3. Include your environment details (OS, Node.js version, etc.)

---

Built with ❤️ using modern web technologies for efficient project management.