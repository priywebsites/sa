# Sahil Hot Cuts - Barber Website

## Overview

This is a professional barber service website for "Sahil Hot Cuts" based in Winnipeg, Manitoba. The application serves as a business showcase featuring premium barber services, portfolio gallery, client reviews, and contact information. It's built as a full-stack web application with a React frontend and Express backend, designed to establish an online presence for the barbering business and facilitate customer engagement.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: Comprehensive component library using Radix UI primitives with shadcn/ui styling
- **Animations**: Framer Motion for smooth animations and transitions
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: Hot reloading with tsx for development mode
- **Build Process**: esbuild for production bundling
- **Storage Interface**: Abstracted storage layer with in-memory implementation (expandable to database)

### Data Storage
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database**: PostgreSQL (via Neon serverless)
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Session Storage**: PostgreSQL session store support via connect-pg-simple

### Development Environment
- **Build Tool**: Vite with React plugin
- **Development Server**: Custom Express server with Vite middleware integration
- **Hot Module Replacement**: Enabled in development mode
- **TypeScript**: Strict mode enabled with path mapping for clean imports

### UI Design System
- **Design Language**: "New York" style from shadcn/ui
- **Color Scheme**: Neutral base colors with CSS custom properties
- **Typography**: Inter font family
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Component Architecture**: Modular components with consistent styling patterns

### Authentication & Session Management
- **User Schema**: Basic user model with username/password fields
- **Session Handling**: Prepared for PostgreSQL-backed sessions
- **Security**: UUIDs for user identification, password hashing ready

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18+ with TypeScript support
- **Build Tools**: Vite, esbuild, PostCSS with Autoprefixer
- **Server**: Express.js with middleware support

### Database & ORM
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Validation**: Drizzle-Zod integration for type-safe schemas

### UI & Design
- **Component Library**: Radix UI primitives (20+ components)
- **Styling**: Tailwind CSS with class-variance-authority for component variants
- **Icons**: Lucide React icon library
- **Animations**: Framer Motion for transitions and interactions

### Development Tools
- **Replit Integration**: Custom plugins for development environment
- **Session Management**: connect-pg-simple for PostgreSQL sessions
- **Utilities**: clsx and tailwind-merge for conditional styling

### Additional Libraries
- **Date Handling**: date-fns for date manipulation
- **Form Management**: React Hook Form with Hookform resolvers
- **Command Interface**: cmdk for command palette functionality
- **Carousel**: Embla Carousel for image galleries