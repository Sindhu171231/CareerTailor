# Resume Optimization App

## Overview

This is an AI-powered resume optimization web application that helps users tailor their resumes to specific job descriptions. The app allows users to upload their resume (PDF or DOCX), input job details via URL or description, and receive an optimized resume with extracted skills analysis. Users can also edit their resumes using natural language prompts and download the final optimized version.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system following Linear/Notion productivity tool aesthetics
- **State Management**: TanStack Query for server state, React hooks for local state
- **Routing**: Wouter for client-side routing
- **File Structure**: Component-based architecture with separation of UI components, pages, and business logic

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **File Upload**: Multer middleware for handling PDF and DOCX file uploads (10MB limit)
- **API Design**: RESTful endpoints with input validation using Zod schemas
- **Error Handling**: Centralized error middleware with structured error responses
- **Development Tools**: Hot module replacement with Vite integration in development mode

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon serverless PostgreSQL for cloud deployment
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Session Storage**: In-memory storage during development with planned PostgreSQL session store
- **File Storage**: Temporary memory storage for uploaded files during processing

### Authentication and Authorization
- **Current State**: Basic user schema with username/password fields defined
- **Session Management**: Express sessions with connect-pg-simple for PostgreSQL session storage
- **Future Implementation**: User authentication system for resume management and history

### Design System and UI
- **Component Library**: Comprehensive Shadcn/ui component system with Radix UI primitives
- **Theme System**: CSS custom properties supporting light/dark modes
- **Typography**: Inter font family with structured hierarchy
- **Color Palette**: Professional neutral colors with semantic color tokens
- **Layout**: Card-based interface with consistent spacing using Tailwind utility classes
- **Responsive Design**: Mobile-first approach with responsive breakpoints

### File Processing Workflow
- **Upload Validation**: File type restrictions (PDF, DOCX) with size limits
- **Processing Pipeline**: Resume analysis, skill extraction, job description parsing
- **Optimization Engine**: AI-powered resume tailoring based on job requirements
- **Download Generation**: Formatted resume output in multiple formats

## External Dependencies

### UI and Component Libraries
- **Radix UI**: Comprehensive set of accessible React primitives for complex UI components
- **Shadcn/ui**: Pre-built component library built on Radix UI with Tailwind CSS styling
- **Lucide React**: Icon library for consistent iconography throughout the application
- **Class Variance Authority**: Utility for creating variant-based component APIs

### Database and ORM
- **Drizzle ORM**: Type-safe ORM with PostgreSQL support for database operations
- **Neon Database**: Serverless PostgreSQL provider for cloud deployment
- **Connect-pg-simple**: PostgreSQL session store for Express sessions

### File Handling and Processing
- **Multer**: Express middleware for handling multipart/form-data file uploads
- **Form-data**: Library for creating multipart form data for external API calls

### Development and Build Tools
- **Vite**: Fast build tool and development server with React support
- **TypeScript**: Type safety across frontend and backend with shared types
- **Tailwind CSS**: Utility-first CSS framework for styling
- **ESBuild**: Fast JavaScript bundler for production builds

### Validation and Data Handling
- **Zod**: TypeScript-first schema validation for API inputs and data validation
- **React Hook Form**: Form state management with validation integration
- **TanStack Query**: Server state management with caching and synchronization

### Deployment and Runtime
- **Express.js**: Web application framework for Node.js backend
- **Node.js**: JavaScript runtime for server-side execution
- **Replit**: Development and deployment platform with integrated tooling