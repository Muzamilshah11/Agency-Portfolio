# Portfolio Application - Development Context

## Project Overview

This is a Next.js 16.1.0 portfolio application bootstrapped with `create-next-app`. It serves as a personal portfolio website built with modern React and Next.js features. The application uses TypeScript, Tailwind CSS for styling, and implements dark mode support.

### Key Technologies

- **Framework**: Next.js 16.1.0 (App Router)
- **Language**: TypeScript 5+
- **Styling**: Tailwind CSS v4 with PostCSS
- **Runtime**: React 19.2.3 and React DOM 19.2.3
- **Animation**: Framer Motion 12.23.26
- **Icons**: React Icons 5.5.0
- **Fonts**: Google Fonts (Geist and Geist Mono) with automatic optimization
- **Compiler**: React Compiler enabled

### Architecture

The project follows the Next.js App Router convention with the following structure:
- `src/app/` - Contains the main application routes and components
- `src/app/layout.tsx` - Root layout with font configuration
- `src/app/page.tsx` - Main homepage component
- `src/app/globals.css` - Global styles and Tailwind integration
- `public/` - Static assets

## Building and Running

### Development Server
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the application.

### Production Build
```bash
npm run build
```

### Production Start
```bash
npm run start
```

### Linting
```bash
npm run lint
```

## Development Conventions

### File Structure
- Components are organized in the `src/app` directory following Next.js routing conventions
- Uses absolute imports with the `@/*` alias mapping to `./src/*`
- CSS is handled through Tailwind CSS with custom theme variables

### Styling Approach
- Tailwind CSS v4 with inline theme configuration
- Dark mode support using CSS media queries
- Font optimization using `next/font`
- Responsive design with Tailwind's utility classes

### Code Quality
- TypeScript for type safety
- ESLint with Next.js recommended configurations
- React Compiler enabled for performance optimization
- Strict TypeScript settings enabled

### Key Features
- Automatic font optimization
- Dark/light mode support
- Responsive design
- Modern React patterns (hooks, server components where applicable)
- Component-based architecture
- Accessibility considerations

## Configuration Files

- `next.config.ts`: Next.js configuration with React Compiler enabled
- `tsconfig.json`: TypeScript configuration with Next.js plugin
- `postcss.config.mjs`: PostCSS configuration for Tailwind CSS
- `eslint.config.mjs`: ESLint configuration with Next.js presets
- `.gitignore`: Standard Next.js git ignore rules

## Dependencies

### Production Dependencies
- `next`: Next.js framework
- `react` and `react-dom`: React runtime
- `framer-motion`: Animation library
- `react-icons`: Icon components

### Development Dependencies
- `@types` packages for TypeScript support
- `tailwindcss` and `@tailwindcss/postcss`: Styling tools
- `eslint` and `eslint-config-next`: Linting
- `typescript`: Type checking
- `babel-plugin-react-compiler`: React compiler plugin

## Notes for Development

1. The application is currently in a basic state (starter template) and needs to be customized for a portfolio
2. The main page is located at `src/app/page.tsx`
3. Layout customization can be done in `src/app/layout.tsx`
4. Global styles are in `src/app/globals.css`
5. Remember to update the metadata in `layout.tsx` with portfolio-specific information
6. The React Compiler is enabled for performance optimization