# Architecture & Tech Stack Summary
## Minimalist Recipe & Meal Planning App

---

## Executive Summary

| Decision | Choice | Rationale |
|----------|--------|-----------|
| **Platform** | Web (PWA) | Faster iteration, no App Store friction, shareable URLs |
| **Hosting** | Vercel | Free tier, edge network, instant deploys |
| **Framework** | React 18 + TypeScript | Industry standard, type safety, large ecosystem |
| **Build** | Vite | Fastest DX, native ESM |
| **Styling** | Tailwind CSS | Utility-first, minimal bundle |
| **State** | Zustand + TanStack Query | Minimal boilerplate, excellent offline support |
| **Database** | IndexedDB (Dexie.js) | Full offline, no backend needed for v1 |
| **Offline** | Service Worker (Workbox) | Pre-caching, background sync |

---

## Stack Details

### Frontend Layer

```
React 18.x
├── TypeScript 5.x
├── React Router 6.x (routing)
├── React Hook Form + Zod (forms + validation)
└── Lucide React (icons)
```

### State Management

```
Zustand (UI state)
├── Filters, modals, notifications
├── Current week selection
└── Theme preferences

TanStack Query (async/persistent state)
├── Recipe queries
├── Meal plan mutations
└── Cache invalidation
```

### Data Persistence

```
Dexie.js (IndexedDB wrapper)
├── recipes table
├── mealPlans table
├── pantryItems table
└── Reactive queries
```

### Offline Strategy

```
Workbox (Service Worker)
├── Pre-cache all assets
├── Runtime cache for fonts
├── Network-first for HTML
└── Cache-first for static assets
```

---

## Dependency List

### Production Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.3.0 | UI framework |
| react-dom | ^18.3.0 | DOM rendering |
| react-router-dom | ^6.x | Client-side routing |
| @tanstack/react-query | ^5.x | Async state management |
| zustand | ^4.x | UI state management |
| dexie | ^4.x | IndexedDB wrapper |
| dexie-react-hooks | ^1.x | React bindings for Dexie |
| react-hook-form | ^7.x | Form handling |
| zod | ^3.x | Schema validation |
| lucide-react | ^0.x | Icons |
| uuid | ^9.x | ID generation |

### Development Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| typescript | ^5.x | Type checking |
| vite | ^5.x | Build tool |
| vite-plugin-pwa | ^0.x | PWA generation |
| @vitejs/plugin-react | ^4.x | React plugin for Vite |
| tailwindcss | ^3.x | Utility CSS |
| postcss | ^8.x | CSS processing |
| autoprefixer | ^10.x | CSS vendor prefixes |
| eslint | ^8.x | Linting |
| @typescript-eslint/* | ^6.x | TypeScript ESLint |

---

## Project Initialisation

```bash
# Create project
npm create vite@latest mealplanner -- --template react-ts
cd mealplanner

# Install dependencies
npm install react-router-dom @tanstack/react-query zustand dexie dexie-react-hooks react-hook-form zod lucide-react uuid

# Install dev dependencies
npm install -D tailwindcss postcss autoprefixer vite-plugin-pwa

# Initialise Tailwind
npx tailwindcss init -p

# Start development
npm run dev
```

---

## Key Configuration Files

### vite.config.ts

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'icons/*.png'],
      manifest: {
        name: 'Meal Planner',
        short_name: 'Meals',
        description: 'Plan meals, shop smarter',
        theme_color: '#53653f',
        background_color: '#faf3e1',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
      },
    }),
  ],
});
```

### tailwind.config.ts

```typescript
import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'ivory-mist': '#faf3e1',
        'alabaster-grey': '#d9d9d9',
        'khaki-beige': '#b6b19e',
        'olive-leaf': '#53653f',
        'palm-leaf': '#999664',
      },
    },
  },
  plugins: [],
} satisfies Config;
```

### vercel.json

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

---

## Database Schema (Dexie)

```typescript
// src/db/database.ts
import Dexie, { Table } from 'dexie';
import type { Recipe, MealPlan, PantryItem } from '../types';

export class MealPlannerDB extends Dexie {
  recipes!: Table<Recipe>;
  mealPlans!: Table<MealPlan>;
  pantryItems!: Table<PantryItem>;

  constructor() {
    super('mealplanner');
    
    this.version(1).stores({
      recipes: 'id, name, cuisine, mealType, foodType, createdAt',
      mealPlans: 'id, weekStartDate',
      pantryItems: 'id, ingredientName',
    });
  }
}

export const db = new MealPlannerDB();
```

---

## Deployment Checklist

### Pre-Launch

- [ ] All P0 user stories complete
- [ ] Offline functionality tested (disable network, verify app works)
- [ ] PWA install tested on iOS Safari and Chrome
- [ ] Lighthouse score >90 for Performance, Accessibility
- [ ] Dark mode tested
- [ ] Responsive design tested on mobile, tablet, desktop
- [ ] Seed recipes imported
- [ ] Privacy policy page added
- [ ] Error boundaries in place
- [ ] 404 page implemented

### Vercel Setup

1. Connect GitHub repository
2. Set framework preset to Vite
3. Deploy main branch
4. Configure custom domain (if applicable)
5. Verify HTTPS

### Post-Launch Monitoring

- Vercel Analytics (free tier)
- Core Web Vitals via Vercel
- Error tracking via Sentry (optional, free tier)

---

## Future Backend (When Needed)

When user accounts and sync are required, add:

| Component | Technology | Purpose |
|-----------|------------|---------|
| Auth | Supabase Auth | Email/password, social login |
| Database | Supabase PostgreSQL | Cloud persistence |
| Real-time | Supabase Realtime | Sync across devices |
| Storage | Supabase Storage | Recipe images |

Supabase free tier includes:
- 500MB database
- 1GB storage
- 50,000 monthly active users
- Unlimited API requests

---

## Native iOS Path (Future)

When PWA limitations become unacceptable:

1. **Export data** from web app (JSON)
2. **Create SwiftUI project** in Xcode
3. **Mirror data model** using Swift Codable
4. **Import JSON** into Core Data
5. **Build native UI** (can share design system)
6. **Submit to App Store**

Estimated timeline: 6–8 weeks for feature parity with PWA.

---

## Cost Estimate (v1)

| Item | Monthly Cost |
|------|--------------|
| Vercel hosting | £0 (free tier) |
| Domain (optional) | £1/month (~£12/year) |
| Backend | £0 (none for v1) |
| Analytics | £0 (Vercel included) |
| **Total** | **£0–£1/month** |

---

## Document Conversion

To convert this PRD to other formats locally:

### Markdown → PDF
```bash
# Using Pandoc
pandoc prd-mealplan-app.md -o prd-mealplan-app.pdf --pdf-engine=xelatex

# Using VS Code
# Install "Markdown PDF" extension, right-click → Export PDF
```

### Markdown → DOCX
```bash
# Using Pandoc
pandoc prd-mealplan-app.md -o prd-mealplan-app.docx
```

### Markdown → HTML
```bash
pandoc prd-mealplan-app.md -o prd-mealplan-app.html -s --toc
```

---

**End of Summary**
