# Vue.js Enterprise Starter

A production-ready Vue 3 enterprise starter template with TypeScript, Vite, Pinia, TanStack Query, shadcn-vue, and Tailwind CSS.

## ✨ Features

- **Vue 3** - Composition API with `<script setup>` syntax
- **TypeScript** - Full type safety with strict mode
- **Vite** - Lightning fast HMR and build
- **Pinia** - Intuitive state management
- **TanStack Query** - Powerful data fetching and caching
- **Vue Router 4** - File-based routing with guards
- **shadcn-vue** - Beautiful, accessible UI components
- **Tailwind CSS v4** - Utility-first styling
- **Vee-Validate + Zod** - Form validation with schemas
- **JWT Authentication** - Secure token handling with encrypted storage
- **RBAC** - Role-based access control
- **PWA** - Offline support and installable
- **Testing** - Vitest unit tests + Playwright E2E
- **CI/CD** - GitHub Actions pipeline
- **Docker** - Production-ready containerization

## 🚀 Quick Start

```bash
# Clone the repository
git clone <repo-url> my-app
cd my-app

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

```
src/
├── assets/          # Static assets and styles
├── components/      # Reusable Vue components
│   ├── layout/      # Layout components
│   └── ui/          # shadcn-vue components
├── composables/     # Vue composables (useAuth, usePermissions, useTheme)
├── config/          # App configuration (env, api, permissions, features)
├── lib/             # Utilities (axios, crypto, security, logger, sentry)
├── router/          # Vue Router config and guards
├── schemas/         # Zod validation schemas
├── services/        # API service classes
├── stores/          # Pinia stores
├── types/           # TypeScript type definitions
└── views/           # Page components
    ├── auth/        # Login, Register, Password reset
    ├── dashboard/   # Dashboard, Profile, Settings
    ├── errors/      # 404, 403 error pages
    └── public/      # Home, About, Services, Pricing, Contact
```

## 🔧 Available Scripts

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run type-check   # TypeScript type checking
npm run lint         # Lint and fix files
npm run format       # Format with Prettier
npm run test:unit    # Run unit tests
npm run test:e2e     # Run E2E tests
npm run test         # Run all tests
```

## 🎨 Theming

The app supports three theme modes: **Light**, **Dark**, and **System**.

Theme toggle is available in the navbar and dashboard header. The theme persists across sessions.

### Customizing Colors

Edit `src/assets/styles/main.css` to modify the design tokens:

```css
@theme {
  --color-primary: hsl(222.2 47.4% 11.2%);
  --color-secondary: hsl(210 40% 96.1%);
  /* ... */
}
```

## 🔐 Authentication

The app uses JWT authentication with encrypted localStorage for refresh tokens.

### Token Storage

- **Access Token**: Stored in memory (Pinia store)
- **Refresh Token**: Encrypted using Web Crypto API and stored in localStorage

### Route Guards

Routes are protected using meta fields:

```typescript
{
  path: '/dashboard',
  meta: { requiresAuth: true, permissions: ['dashboard.view'] }
}
```

## 🧪 Testing

### Unit Tests (Vitest)

```bash
npm run test:unit       # Run once
npm run test:unit:watch # Watch mode
```

### E2E Tests (Playwright)

```bash
npm run test:e2e      # Run tests
npm run test:e2e:ui   # Interactive mode
```

## 🐳 Docker

### Development

```bash
docker compose --profile dev up
```

### Production

```bash
docker compose up --build
```

Access at [http://localhost:8080](http://localhost:8080)

## 📦 Deployment

### Environment Variables

Create a `.env.production` file:

```env
VITE_API_URL=https://api.yourapp.com
VITE_SENTRY_DSN=your-sentry-dsn
VITE_SENTRY_ENVIRONMENT=production
```

### Build

```bash
npm run build
```

The `dist/` folder contains the production build.

## 🛠 Configuration

### API Configuration

Edit `src/config/api.ts` to configure API endpoints and base URL.

### Feature Flags

Toggle features in `src/config/features.ts`:

```typescript
export const features = {
  pwa: true,
  mockApi: false,
  darkMode: true,
  analytics: true,
  sentry: true,
}
```

## 📄 License

MIT License - feel free to use this starter for your projects.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing`)
5. Open a Pull Request

---

Built with ❤️ using Vue 3 + Vite
