# Batyr Sewing Factory Website

## Overview

Batyr is a premium blouse manufacturing website featuring a bilingual (Russian/English) public-facing site for showcasing collections, work processes, and company information, plus a complete admin panel for content management. The application is built as a full-stack TypeScript solution with React frontend and Express backend, with session-based authentication protecting the admin area.

## Status

✅ **Production Ready** - Unified CMS system implemented and tested:
- **NEW**: Unified site_content table with single source of truth for all content
- **NEW**: Content Editor with nested forms (RU/EN/Style tabs)
- **NEW**: Flexible background system (none/color/image) with overlay controls
- **NEW**: Image upload through Replit Object Storage
- **NEW**: Style helpers (getTextStyle, getSectionStyle, getSectionOverlay)
- Public-facing bilingual website with collections display and contact forms
- Complete admin panel with authentication, collections CRUD, and requests viewing
- Settings management integrated with frontend (Footer shows dynamic contact info)
- Real-time data persistence with PostgreSQL database
- Session-based authentication with bcrypt password hashing

⚠️ **In Progress**:
- Applying content helpers to all sections (currently Hero and Footer done)
- Telegram bot integration for form notifications

## User Preferences

Preferred communication style: Simple, everyday language.

## Quick Start

**Default Admin Credentials:**
- Username: `admin`
- Password: `admin2025`
- Login URL: `/admin-login`

**Important:** Change the default password after first login in production!

## System Architecture

### Frontend Architecture

**Core Framework**: React 18 with TypeScript, built using Vite as the development server and build tool. The application uses a component-based architecture with modular, reusable UI components.

**Routing**: Wouter provides client-side routing, offering a lightweight alternative to React Router. Implements public routes (/, /admin-login) and protected admin routes (/admin, /admin/collections, /admin/requests) with authentication guards.

**State Management**: 
- TanStack Query v5 handles server state management and API data fetching with automatic cache invalidation
- React Context API manages application-level state (language preferences, authentication)
- Local storage persists user language selection
- AuthProvider component manages authentication state across the app

**UI Components**: shadcn/ui component library (built on Radix UI primitives) provides accessible, customizable components. Tailwind CSS v4 handles styling with a custom design system featuring:
- Dual color themes (light/dark mode)
- Custom color palette with primary brand colors (electric blue, coral pink)
- Typography hierarchy using Inter, Montserrat, and Playfair Display fonts
- Responsive design with mobile-first approach

**Internationalization**: Custom language provider context supports Russian/English switching with persistent storage. Translation function (`t()`) provides simple bilingual content delivery.

**Form Handling**: React Hook Form with Zod validation provides type-safe form management for contact forms and admin CRUD operations.

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js using ES Modules (ESM). The server handles both API routes and serves the built frontend in production.

**Development Setup**: Custom Vite integration provides hot module replacement during development. The server dynamically imports Vite only in development mode and serves static files in production.

**Database Layer**: 
- PostgreSQL via Neon Serverless provides the production database
- Drizzle ORM handles database operations with type-safe queries
- DatabaseStorage implementation provides complete CRUD operations
- Full schema includes users, collections, catalog requests, and contact requests tables

**Storage Pattern**: Abstract storage interface (`IStorage`) provides a clean data access layer. Production uses `DatabaseStorage` with PostgreSQL via Drizzle ORM for all operations.

**API Design**: RESTful API structure with `/api` prefix for all endpoints:
- **Public endpoints**: GET /api/collections (active collections), POST /api/catalog-requests, POST /api/contact-requests, GET /api/content/* (hero, about, why-us, work-steps, settings)
- **Admin endpoints** (protected): Full collections CRUD, GET stats, view all requests, Content management (PATCH hero, about, why-us items, work-steps), Settings management
- **Auth endpoints**: Login, logout, session check, admin initialization, content initialization

### Authentication & Authorization

**Session Management**: Express-session with connect-pg-simple provides PostgreSQL-backed session storage. Sessions persist across server restarts with secure httpOnly cookies.

**Password Security**: bcrypt library handles password hashing with 10 salt rounds. Default admin user can be initialized via POST /api/auth/init-admin.

**Protected Routes**: `requireAuth` middleware guards all admin API endpoints. Frontend AuthProvider + useEffect checks redirect unauthenticated users to /admin-login.

**Security Features**:
- Session cookies with httpOnly, secure (production), sameSite strict
- Password hashing before storage
- Auth state validation on protected route access
- Automatic session cleanup on logout

### Data Schema

**Database Schema** (Drizzle ORM):
- **users**: id (UUID), username (unique), password (hashed), createdAt
- **collections**: id (UUID), nameEn, nameRu, descriptionEn, descriptionRu, images (text[]), isActive (boolean), createdAt
- **catalogRequests**: id (UUID), name, email, phone, createdAt
- **contactRequests**: id (UUID), name, email, phone, message (optional), createdAt
- **heroSection** (singleton): id (UUID), titleRu, titleEn, subtitleRu, subtitleEn, backgroundImage, overlayColor, overlayBlur
- **aboutSection** (singleton): id (UUID), titleRu, titleEn, contentRu, contentEn, image
- **whyUsItems**: id (UUID), titleRu, titleEn, descriptionRu, descriptionEn, icon, displayOrder
- **workSteps**: id (UUID), titleRu, titleEn, descriptionRu, descriptionEn, stepNumber
- **siteSettings** (singleton): id (UUID), phoneNumber, whatsappNumber, telegramUsername, email, address, companyName, telegramBotToken, telegramChatId

**Design Considerations**:
- UUID-based primary keys for better distribution and security
- Drizzle-Zod integration ensures type safety between database and validation layers
- Bilingual content stored in separate columns (nameEn/nameRu, descriptionEn/descriptionRu)
- Images stored as text arrays for multiple images per collection
- Timestamp tracking with createdAt for all entities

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

## Admin Panel Features

### Dashboard (/admin)
- Overview statistics: collections count, catalog requests count, contact requests count
- Quick navigation to management sections
- Welcome card with usage guidance

### Collections Management (/admin/collections)
- **List View**: Grid display of all collections with thumbnails
- **Create**: Dialog-based form with bilingual fields (EN/RU), image URLs (multi-line), active status
- **Edit**: Pre-filled dialog for updating collection details
- **Delete**: Alert dialog confirmation before permanent deletion
- **Features**: Real-time cache invalidation, toast notifications, loading states

### Content Management (/admin - Content tab) **NEW**
- **Hero Section**: Edit main hero titles (RU/EN), subtitles, background image, overlay effects (color, blur)
- **About Section**: Edit about titles (RU/EN), content, and image
- **Why Us Items**: Manage benefits list with titles, descriptions, icons, and display order. Create, edit, delete items
- **Work Steps**: Manage process steps with titles, descriptions, and step numbers. Create, edit, delete steps
- **Features**: Tabbed interface, real-time updates, bilingual content editing

### Settings (/admin - Settings tab) **NEW**
- **Site Settings**: Manage contact information (phone, WhatsApp, Telegram, email, address, company name)
- **Telegram Integration**: Configure bot token and chat ID for form notifications (UI ready, integration pending)
- **Admin Credentials**: Change admin password with current password verification
- **Features**: Form validation, secure password updates, real-time cache invalidation

### Requests Viewing (/admin/requests)
- **Tabbed Interface**: Separate tabs for catalog requests and contact requests
- **Catalog Requests**: Display name, email, phone, submission date
- **Contact Requests**: Display name, email, phone, message, submission date
- **Features**: Badge counters, clickable contact links (tel:/mailto:), formatted dates, empty states

### Navigation
- Shadcn sidebar with collapsible menu
- Active route highlighting
- User info display (logged in as username)
- Logout button in footer

## API Endpoints

### Public Endpoints
```
GET    /api/collections              # Get all active collections
POST   /api/catalog-requests         # Submit catalog request
POST   /api/contact-requests          # Submit contact request
```

### Auth Endpoints
```
POST   /api/auth/init-admin          # Initialize default admin user (one-time)
POST   /api/auth/init-content        # Initialize singleton content tables (hero, about, settings)
POST   /api/auth/login               # Login with username/password
POST   /api/auth/logout              # Logout and destroy session
GET    /api/auth/check               # Check authentication status
POST   /api/admin/change-password    # Change admin password (protected)
```

### Content Endpoints (Public)
```
GET    /api/content/hero             # Get hero section data
GET    /api/content/about            # Get about section data
GET    /api/content/why-us           # Get all why us items
GET    /api/content/work-steps       # Get all work steps
GET    /api/content/settings         # Get public site settings (contact info)
```

### Content Management Endpoints (Protected)
```
PATCH  /api/admin/content/hero/:id          # Update hero section
PATCH  /api/admin/content/about/:id         # Update about section
PATCH  /api/admin/content/why-us/:id        # Update why us item
DELETE /api/admin/content/why-us/:id        # Delete why us item
PATCH  /api/admin/content/work-steps/:id    # Update work step
DELETE /api/admin/content/work-steps/:id    # Delete work step
GET    /api/admin/settings                  # Get full site settings
PATCH  /api/admin/settings/:id              # Update site settings
```

### Admin Endpoints (Protected)
```
GET    /api/admin/stats              # Dashboard statistics
GET    /api/admin/collections        # Get all collections (including inactive)
POST   /api/admin/collections        # Create new collection
PATCH  /api/admin/collections/:id    # Update collection
DELETE /api/admin/collections/:id    # Delete collection
GET    /api/admin/catalog-requests   # Get all catalog requests
GET    /api/admin/contact-requests   # Get all contact requests
```

## Testing

End-to-end tests verify:
- Admin login flow with session persistence
- Protected route authentication guards
- Collections CRUD operations (create, read, update, delete)
- Requests viewing with tab navigation
- Logout and session cleanup
- Dashboard statistics display

## Future Enhancements

### Potential Features
- Email notifications for new requests
- Image upload service for collections (currently uses URLs)
- User management (multiple admin users, roles)
- Request status tracking (new, in progress, completed)
- Analytics dashboard with charts
- Collection categories/filtering
- Bulk operations (multi-select delete, export)
- Search functionality across collections and requests