# PortfolioApp Development Guidelines

Auto-generated from all feature plans. Last updated: 2025-12-21

## Active Technologies

- Next.js 14+ (App Router)
- JavaScript (no TypeScript)
- Tailwind CSS
- Framer Motion
- React Icons
- React Hooks

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── [page-name]/
│       └── page.tsx
├── components/
│   └── [reusable-components].tsx
├── lib/
│   └── [utility-functions].js
└── styles/
    └── globals.css

public/
├── favicon.ico
└── [static-assets]

.eslintrc.js
next.config.js
package.json
tsconfig.json
```

## Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run linter

## Code Style

- Use functional components with React Hooks
- Implement responsive design with Tailwind CSS utility classes
- Apply animations consistently using Framer Motion
- Ensure accessibility with proper ARIA attributes
- Follow Next.js conventions for file-based routing
- Use React Icons for all iconography needs
- Maintain clean component architecture with separation of concerns

## Recent Changes

- Initial setup with Next.js App Router structure
- Implementation of dark/light mode toggle
- Integration of Framer Motion for smooth animations
- Responsive design with Tailwind CSS
- SEO-friendly meta tags and accessibility attributes

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
