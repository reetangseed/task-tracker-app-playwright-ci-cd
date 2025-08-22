# Overview

This is a full-stack project management application called "ProjectHub" built with React, Express, and PostgreSQL. It provides a comprehensive dashboard for managing projects, tasks, team members, and files with real-time activity tracking. The application features a modern UI with project cards, task management, file uploads, progress charts, and an activity feed.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Pattern**: RESTful API with organized route handlers
- **Database ORM**: Drizzle ORM for type-safe database operations
- **File Handling**: Multer middleware for file upload processing
- **Development**: Hot module replacement via Vite middleware integration

## Database Design
- **Database**: PostgreSQL with connection pooling
- **Schema**: Drizzle schema definitions with relationships between users, projects, tasks, project members, files, and activities
- **Enums**: PostgreSQL enums for priority levels (low, medium, high) and status values (pending, in_progress, completed, on_hold)
- **Data Types**: UUID primary keys, timestamps, and proper foreign key relationships

## Component Architecture
- **Layout**: Fixed sidebar navigation with main content area
- **Dashboard Components**: Modular components for stats cards, project cards, task items, activity feed, progress charts, and file upload
- **UI System**: Consistent design system with reusable components, proper TypeScript props, and accessibility features
- **Responsive Design**: Mobile-first approach with responsive breakpoints

## File Upload System
- **Storage**: Local file system with configurable upload directory
- **Validation**: File type restrictions and size limits (10MB max)
- **Supported Types**: Documents (PDF, Word, Excel, PowerPoint) and images (JPEG, PNG, GIF, SVG)

# External Dependencies

## Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database connection for Neon serverless
- **drizzle-orm** and **drizzle-kit**: Type-safe ORM and migration tools
- **@tanstack/react-query**: Server state management and caching
- **express**: Node.js web framework for the backend API

## UI and Styling
- **@radix-ui/react-***: Headless UI primitives for accessibility
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant API for component styling
- **clsx**: Utility for constructing className strings

## Development Tools
- **vite**: Build tool and development server
- **tsx**: TypeScript execution for Node.js
- **wouter**: Lightweight React router
- **multer**: File upload middleware
- **chart.js**: Data visualization for progress charts

## Form and Validation
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **drizzle-zod**: Zod schema generation from Drizzle schemas

## Additional Utilities
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **cmdk**: Command palette component
- **embla-carousel-react**: Carousel component