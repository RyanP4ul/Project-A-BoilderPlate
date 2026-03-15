# Tech Stack Documentation

## Overview

This project is a real-time, single-page application (SPA) boilerplate built with a modern, type-safe stack. It leverages the performance benefits of **Bun** as a runtime, paired with **ElysiaJS** on the backend and **SvelteKit** on the frontend to create a seamless, responsive user experience.

The architecture is designed to support real-time updates through WebSocket connections, with a focus on developer experience, type safety, and maintainability.

---

## Frontend Stack

### Core Framework & Build Tools

- **SvelteKit** (v2.50+)
  - Modern meta-framework for Svelte applications
  - Handles routing, server-side rendering (SSR), and static site generation (SSG)
  - Built-in file-based routing system
  - Excellent performance optimization out of the box

- **Svelte** (v5.51+)
  - Lightweight, compiler-based JavaScript framework
  - Reactive by default with minimal boilerplate
  - Excellent for building interactive, real-time UIs
  - Ships less JavaScript to the browser compared to traditional frameworks

- **Vite** (v7.3+)
  - Lightning-fast build tool and dev server
  - Instant HMR (Hot Module Replacement) for rapid development
  - Optimized production builds with code splitting

### Styling & UI

- **TailwindCSS** (v4.1+)
  - Utility-first CSS framework
  - Enables rapid UI development with pre-defined classes
  - Minimal bundle size through tree-shaking
  - `@tailwindcss/forms` and `@tailwindcss/typography` plugins for enhanced components

### Type Safety & Validation

- **TypeScript** (v5.9+)
  - Ensures type safety across the entire application
  - Catches errors at development time
  - Improves code maintainability and IDE support

- **Zod** (v4.3+)
  - Runtime schema validation library
  - Validates API responses from the backend
  - Provides TypeScript type inference from schema definitions

### Code Quality

- **Prettier** (v3.8+)
  - Automatic code formatting
  - `prettier-plugin-svelte` for Svelte component formatting
  - `prettier-plugin-tailwindcss` for consistent class ordering

- **Svelte Check**
  - Static analysis for Svelte components
  - Catches common errors before runtime

---

## Backend Stack

### Runtime & Framework

- **Bun** (latest)
  - All-in-one JavaScript runtime (drop-in Node.js replacement)
  - Significantly faster build and execution times
  - Built-in package manager and test runner
  - Excellent for high-performance server applications

- **ElysiaJS** (latest)
  - Lightweight, high-performance web framework
  - Built specifically for Bun runtime
  - TypeScript-first with excellent type inference
  - Minimal overhead, ideal for real-time applications

### Database & ORM

- **PostgreSQL** (via `pg` driver)
  - Robust, open-source relational database
  - Excellent support for JSON data types
  - ACID compliance ensures data integrity

- **Drizzle ORM** (v0.45+)
  - Lightweight, type-safe SQL query builder
  - SQL-first approach with TypeScript support
  - Built-in schema migrations and version control
  - Generates migrations automatically

### Authentication & Security

- **JWT (JSON Web Tokens)**
  - Stateless authentication mechanism
  - `@elysiajs/jwt` plugin for seamless integration
  - Secure, scalable approach for API authentication

- **Cookies** (`@elysiajs/cookie`)
  - Secure cookie management for sensitive tokens
  - Protection against common web vulnerabilities

### Real-Time Communication

- **WebSockets** (via Elysia)
  - Enables bidirectional, real-time communication
  - Low-latency updates for live features
  - Connection persistence for continuous data streaming

### Type Safety & Validation

- **Zod** (v4.3+)
  - Runtime schema validation for API requests
  - Ensures data integrity at the API boundary
  - Automatically generates TypeScript types from schemas

### Cross-Origin Support

- **CORS** (`@elysiajs/cors`)
  - Enables secure cross-origin requests
  - Prevents unauthorized access to backend resources
  - Configurable policies per environment

---

## Development Workflow

### Running the Application

**Backend:**
```bash
# Development with hot reload
bun run dev

# Run tests
bun run test

# Build for production
bun run build:production

# Start production server
./server.exe --port 5588 --env production
```

**Frontend:**
```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Format code
npm run format
```

### Database Management

```bash
# Generate new migrations
drizzle-kit generate

# Run pending migrations
drizzle-kit migrate

# Push schema directly (for development)
drizzle-kit push

# View database in browser UI
drizzle-kit studio

# Drop database (use with caution)
drizzle-kit drop
```

---

## Architecture Highlights

### Real-Time Capabilities
The combination of **WebSockets**, **ElysiaJS**, and **Svelte's reactivity** enables:
- Live data updates without page refresh
- Instant UI reactivity to server events
- Efficient data synchronization
- Low latency communication

### Type Safety Across the Stack
- **Backend**: ElysiaJS + TypeScript provides type-safe route handlers
- **Frontend**: SvelteKit + TypeScript + Zod ensures compile-time and runtime validation
- **Shared Types**: Zod schemas can be exported to frontend for consistent validation

### Performance
- **Bun Runtime**: Significantly faster than Node.js
- **Svelte**: Compiles to highly optimized vanilla JavaScript
- **Vite**: Instant cold starts and HMR during development
- **Minimal Dependencies**: Focused, lightweight tooling reduces bundle size

---

## Deployment Considerations

- **Backend**: Compiles to standalone executable via Bun, easy containerization
- **Frontend**: Static-site generation ready, CDN-friendly
- **Environment Configuration**: `.env` files for development and production secrets
- **Database**: PostgreSQL connections via environment variables for flexibility

---

## Summary

This tech stack represents a modern, cohesive choice for building type-safe, real-time web applications. It prioritizes developer experience, performance, and maintainability while keeping dependencies lean and focused. The boilerplate is well-suited for applications requiring live data synchronization, instant user feedback, and scalable real-time features.
