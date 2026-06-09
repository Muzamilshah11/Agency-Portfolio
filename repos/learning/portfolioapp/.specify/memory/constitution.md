<!--
Sync Impact Report:
- Version change: 0.1.0 → 1.0.0
- Modified principles: All principles newly defined
- Added sections: Core Principles (5), Additional Constraints, Development Workflow
- Removed sections: None
- Templates requiring updates: N/A (new constitution)
- Follow-up TODOs: None
-->
# PortfolioApp Constitution

## Core Principles

### I. Next.js App Router Architecture
Modern Next.js 14+ App Router must be used with clean enterprise-grade code structure; All pages placed in src/app/ directory following Next.js conventions (page.tsx for Home, about/page.tsx, etc.); Strict adherence to file-based routing system with proper layout organization.

### II. Tailwind CSS Styling System
Tailwind CSS is the exclusive styling solution with focus on clean, maintainable design; All styling implemented through utility classes; Custom components must use consistent design system with card shadows, rounded corners, gradients, and responsive layouts.

### III. Smooth Animations with Framer Motion
Framer Motion library required for all interactive elements and page transitions; Specific animation patterns: fade-in effects for content loading, hover animations for interactive elements; Animations must enhance UX without sacrificing performance.

### IV. React Icons for Visual Elements
React Icons library must be used for all iconography needs; Icons should be consistently sized and styled to match overall design language; Proper accessibility attributes required for all decorative and functional icons.

### V. Responsive Design & Dark/Light Mode
Fully mobile-responsive design is mandatory across all screen sizes; Dark/light mode toggle must be implemented with seamless transition; All components must render properly in both color schemes with appropriate contrast ratios.

## Additional Constraints

Technology stack requirements: Next.js 14+, Tailwind CSS, JavaScript (no TypeScript), Framer Motion, React Icons; No localStorage usage (static content only); No backend integration required; SEO-friendly meta tags mandatory on all pages; Full accessibility compliance with ARIA attributes.

## Development Workflow

Professional, expert-level quality code required with proper traceability in specifications; React hooks must be used appropriately where state management or side effects needed; Clean component architecture with separation of concerns; All code must follow enterprise-grade patterns with proper documentation and comments where complex logic exists.

## Governance

This constitution supersedes all other development practices; All code reviews must verify compliance with these principles; Amendments require formal documentation and team approval with migration plan if needed; All features must align with the stated technology stack and architectural decisions.

**Version**: 1.0.0 | **Ratified**: 2025-06-13 | **Last Amended**: 2025-12-21
