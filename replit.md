# Batyr Sewing Factory Website

## Overview
Batyr is a premium blouse manufacturing website featuring a bilingual (Russian/English) public-facing site for showcasing collections, work processes, and company information. It includes a comprehensive admin panel for content management. The project aims to provide a unified CMS solution with a focus on real-time data persistence, secure authentication, and a modern user experience. Key capabilities include displaying product collections, managing site content, processing customer requests, and providing an intuitive administration interface.

## Recent Updates
- **Vercel Deployment Fixed**: Resolved all serverless deployment issues
  - Modified `server/index.ts` to export `createApp()` function for Vercel
  - Created `api/index.ts` serverless handler that imports and initializes Express app
  - **Fixed all ESM imports** - added `.js` extension to all relative imports (required for Vercel)
  - **Replaced path aliases** - changed `@shared/schema` to `../shared/schema.js` in server files
  - **Isolated Vite from production** - vite.config.ts only loads in dev, not in Vercel serverless
  - **Fixed static files serving** - on Vercel, static files served via CDN (not Express)
  - **Fixed sessions on Vercel** - added `trust proxy` for secure cookies behind reverse proxy
  - **Architecture**: Frontend via @vercel/static-build, API via @vercel/node serverless
  - Express sessions work with PostgreSQL in serverless environment
  - See `VERCEL_DEPLOYMENT.md` for complete deployment instructions
- **Dynamic Company Name**: All instances of "BATYR" throughout the site now use settings.companyName from the database
  - Header logo displays dynamic company name
  - Footer logo and copyright display dynamic company name
  - Hero section title includes dynamic company name
  - Production/About section text includes dynamic company name
  - Why Us section subtitle includes dynamic company name
  - Image alt text uses dynamic company name
  - Fallback to "BATYR" if settings not loaded

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built with React 18 and TypeScript, using Vite for development and bundling. It employs a component-based architecture with Wouter for client-side routing. State management is handled by TanStack Query for server state and React Context API for application-level state. UI components are sourced from shadcn/ui, styled with Tailwind CSS, and feature a custom design system supporting dual color themes and responsive design. Internationalization is managed via a custom language provider for Russian/English content. Forms are handled with React Hook Form and Zod for validation.

### Backend Architecture
The backend uses Express.js with TypeScript and Node.js (ESM). It serves API routes and the built frontend. PostgreSQL (Neon Serverless) is the database, accessed via Drizzle ORM for type-safe queries. A RESTful API structure is implemented with public and protected admin endpoints. Session-based authentication using `express-session` with PostgreSQL-backed storage and bcrypt for password hashing secures the admin area.

### Data Schema
The database schema, defined with Drizzle ORM, includes tables for `users`, `collections`, `catalogRequests`, `contactRequests`, and singleton tables for `heroSection`, `aboutSection`, `whyUsItems`, `workSteps`, and `siteSettings`. UUIDs are used for primary keys, and content supports bilingual storage (e.g., `nameEn`, `nameRu`).

### Build & Deployment
Development uses Vite with HMR. Production builds optimize the frontend with Vite and bundle the backend with esbuild. Deployment is optimized for Vercel.

## External Dependencies

### Core Infrastructure
- **Neon Serverless PostgreSQL**: Cloud-native database.
- **Vercel**: Deployment platform.

### UI & Styling
- **Radix UI**: Accessible component primitives.
- **Tailwind CSS**: Utility-first styling framework.
- **Lucide React & React Icons**: Icon libraries.

### Development Tools
- **Vite**: Build tool and dev server.
- **TypeScript**: Language.
- **Drizzle Kit**: Database migration and schema management.

### Form & Validation
- **React Hook Form**: Form state management.
- **Zod**: Schema validation.
- **@hookform/resolvers**: Zod integration for React Hook Form.

### Data Fetching
- **TanStack Query**: Server state management.

### Utility Libraries
- **class-variance-authority**: Type-safe variant styling.
- **clsx & tailwind-merge**: Conditional class name utilities.
- **date-fns**: Date manipulation.
- **nanoid**: Unique ID generation.

### Backend Dependencies
- **Express.js**: Web server framework.
- **ws**: WebSocket implementation (for Neon database).
- **connect-pg-simple**: PostgreSQL session store.
- **bcrypt**: Password hashing.