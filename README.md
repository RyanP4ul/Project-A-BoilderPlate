# Tech Stack Documentation

## Overview

<p align="center">
  <img src="screenshots/ss_3.png" alt="You Sucks" />
</p>

A real-time, single-page application (SPA) boilerplate built with modern, type-safe technologies.

---

## Frontend Stack

### Core Framework & Build Tools

- **SvelteKit** (v2.50+)
- **Svelte** (v5.51+)
- **Vite** (v7.3+)

### Styling & UI

- **TailwindCSS** (v4.1+)

### Type Safety & Validation

- **TypeScript** (v5.9+)
- **Zod** (v4.3+)

### Code Quality

- **Prettier** (v3.8+)
- **Svelte Check**

---

## Backend Stack

### Runtime & Framework

- **Bun** (latest)
- **ElysiaJS** (latest)

### Database & ORM

- **PostgreSQL**
- **Drizzle ORM** (v0.45+)

### Authentication & Security

- **JWT (JSON Web Tokens)**
- **Cookies** (`@elysiajs/cookie`)

### Real-Time Communication

- **WebSockets**

### Type Safety & Validation

- **Zod** (v4.3+)

### Cross-Origin Support

- **CORS** (`@elysiajs/cors`)

---

## Development Workflow

### Running the Application

**Backend:**
```bash
bun run dev
bun run test
bun run build:production
./server.exe --port 5588 --env production
```

**Frontend:**
```bash
npm run dev
npm run build
npm run preview
npm run format
```

### Database Management

```bash
drizzle-kit generate
drizzle-kit migrate
drizzle-kit push
drizzle-kit studio
drizzle-kit drop
```

---

## Summary

A modern tech stack for building type-safe, real-time web applications with focus on performance and developer experience.

<div style="display: flex; flex-direction: column;">
  <div style="display: flex; justify-content: center;">
    <img src="screenshots/ss_1.png" alt="Image 1" width="400"/>
    <img src="screenshots/ss_2.png" alt="Image 2" width="400"/>
  </div>
</div>
