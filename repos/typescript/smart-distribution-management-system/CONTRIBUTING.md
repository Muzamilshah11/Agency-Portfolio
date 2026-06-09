# Contributing Guidelines

## 🤝 How to Contribute

Thank you for considering contributing to the Smart Distribution Management System!

## 📋 Development Setup

1. Fork the repository
2. Clone your fork
3. Follow [SETUP.md](./SETUP.md) for installation
4. Create a feature branch: `git checkout -b feature/your-feature`

## 🎯 Code Standards

### TypeScript
- Use strict TypeScript types
- Avoid `any` types
- Define interfaces for all data structures

### React Components
- Use functional components with hooks
- Keep components small and focused
- Use proper prop types

### API Routes
- Validate all inputs with Zod
- Return consistent response formats
- Handle errors gracefully

### Database
- Use Prisma for all database operations
- Never write raw SQL queries
- Always use transactions for multi-step operations

## 🧪 Testing

```bash
# Run linter
npm run lint

# Build check
npm run build
```

## 📝 Commit Messages

Follow conventional commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test additions/changes
- `chore:` Build/config changes

Example: `feat: add shop search functionality`

## 🔀 Pull Request Process

1. Update documentation if needed
2. Ensure code passes linting
3. Test your changes thoroughly
4. Create PR with clear description
5. Link related issues

## 🐛 Bug Reports

Include:
- Clear description
- Steps to reproduce
- Expected vs actual behavior
- Environment details
- Screenshots if applicable

## 💡 Feature Requests

Include:
- Clear use case
- Expected behavior
- Mockups/examples if applicable

## 📞 Questions?

Open an issue with the `question` label.

---

**Thank you for contributing!**
