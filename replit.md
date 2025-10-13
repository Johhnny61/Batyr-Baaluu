# Batyr Sewing Factory Website

## Overview

Batyr is a premium blouse manufacturing website featuring a bilingual (Russian/English) public-facing site for showcasing collections, work processes, and company information. The application is built as a full-stack TypeScript solution with React frontend and Express backend, designed to handle both content presentation and future admin functionality for managing collections and site content.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Core Framework**: React 18 with TypeScript, built using Vite as the development server and build tool. The application uses a component-based architecture with modular, reusable UI components.

**Routing**: Wouter provides client-side routing, offering a lightweight alternative to React Router. Currently implements a simple home page route with a 404 fallback.

**State Management**: 
- TanStack Query v5 handles server state management and API data fetching
- React Context API manages application-level state (language preferences)
- Local storage persists user language selection

**UI Components**: shadcn/ui component library (built on Radix UI primitives) provides accessible, customizable components. Tailwind CSS v4 handles styling with a custom design system featuring:
- Dual color themes (light/dark mode)
- Custom color palette with primary brand colors (electric blue, coral pink)
- Typography hierarchy using Inter, Montserrat, and Playfair Display fonts
- Responsive design with mobile-first approach

**Internationalization**: Custom language provider context supports Russian/English switching with persistent storage. Translation function (`t()`) provides simple bilingual content delivery.

**Form Handling**: React Hook Form with Zod validation provides type-safe form management (infrastructure ready for admin panels).

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js using ES Modules (ESM). The server handles both API routes and serves the built frontend in production.

**Development Setup**: Custom Vite integration provides hot module replacement during development. The server dynamically imports Vite only in development mode and serves static files in production.

**Database Layer**: 
- PostgreSQL via Neon Serverless provides the production database
- Drizzle ORM handles database operations with type-safe queries
- Currently implements a minimal user schema (foundation for authentication)

**Storage Pattern**: Abstract storage interface (`IStorage`) allows for flexible data layer implementations. Current implementation includes:
- `MemStorage`: In-memory storage for development
- Infrastructure ready for `DatabaseStorage` implementation using Drizzle ORM

**API Design**: RESTful API structure with `/api` prefix for all endpoints. Currently minimal routes implemented, with infrastructure ready for:
- Collection management endpoints
- Content management system
- Contact form submissions

### Authentication & Authorization

**Session Management**: Express-session with connect-pg-simple provides PostgreSQL-backed session storage (infrastructure configured but not yet implemented).

**Password Security**: bcrypt library configured for password hashing (ready for admin authentication).

### Data Schema

**Current Database Schema** (Drizzle ORM):
- Users table with UUID primary keys, username/password fields
- Zod schemas provide runtime validation for user input

**Design Considerations**:
- UUID-based primary keys for better distribution and security
- Drizzle-Zod integration ensures type safety between database and validation layers
- Schema designed for extension (collections, products, content planned)

### Build & Deployment

**Development**: 
- Vite dev server with HMR
- TypeScript type checking
- Replit-specific plugins for development experience

**Production Build**:
- Vite builds optimized frontend bundle
- esbuild bundles backend with external package handling
- ESM output format for Node.js compatibility
- Vercel deployment optimization with dynamic imports

**Path Resolution**: TypeScript path aliases provide clean imports:
- `@/*`: Client source files
- `@shared/*`: Shared types and schemas
- `@assets/*`: Static assets

## External Dependencies

### Core Infrastructure
- **Neon Serverless PostgreSQL**: Cloud-native database with WebSocket support for serverless environments
- **Vercel**: Primary deployment platform (configuration optimized for successful deployment)

### UI & Styling
- **Radix UI**: Accessible component primitives (accordion, dialog, dropdown, etc.)
- **Tailwind CSS**: Utility-first styling framework with custom configuration
- **Lucide React**: Icon library
- **React Icons**: Additional icon sets (social media icons)

### Development Tools
- **Vite**: Build tool and dev server with React plugin
- **TypeScript**: Type safety across frontend and backend
- **Drizzle Kit**: Database migration and schema management tool

### Form & Validation
- **React Hook Form**: Performant form state management
- **Zod**: TypeScript-first schema validation
- **@hookform/resolvers**: Integration between React Hook Form and Zod

### Data Fetching
- **TanStack Query**: Server state management with caching and synchronization

### Utility Libraries
- **class-variance-authority**: Type-safe variant styling
- **clsx & tailwind-merge**: Conditional class name utilities
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation

### Backend Dependencies
- **Express.js**: Web server framework
- **ws**: WebSocket implementation for Neon database
- **connect-pg-simple**: PostgreSQL session store for express-session

### Planned Integrations
- Email service for contact form submissions
- Image upload/storage service for collection management
- Admin authentication system using existing session infrastructure