# Smart Distribution Management System (SDMS)

A comprehensive wholesale business management platform for managing distributors, shops, visits, and ledger entries with GPS tracking capabilities.

## 🚀 Features

- **Role-Based Access Control**: Separate interfaces for Admin and Distributors
- **Distributor Management**: Create and manage distributor accounts with visit thresholds
- **Shop Management**: Track shops with GPS coordinates and assignments
- **Visit Logging**: GPS-based visit tracking with timestamps
- **Ledger System**: Complete khata (ledger) management with balance tracking
- **Inactive Shop Detection**: Automatic alerts for shops not visited within threshold
- **Billing & Pricing**: Multi-tier pricing plans with customizable features
- **License Management**: Track tenant licenses with expiration monitoring
- **Activity Logs**: Comprehensive audit trail for all user actions
- **Mobile-First Design**: Responsive UI optimized for mobile distributors
- **Secure Authentication**: NextAuth.js with bcrypt password hashing

## 📋 Prerequisites

- Node.js 20+
- PostgreSQL (Neon Database)
- npm or yarn

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd smart-distribution-management-system
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables

See [SETUP.md](./SETUP.md) for detailed setup instructions.

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Update with your Neon PostgreSQL credentials.

### 4. Setup database

See [DATABASE.md](./DATABASE.md) for database configuration details.

```bash
# Quick setup (all-in-one)
npm run setup

# Or manual steps:
npx prisma generate
npx prisma db push
npx prisma db seed
```

### 5. Start development server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## 🔐 Default Credentials

After seeding the database:

**Admin Account:**
- Email: `admin@sdms.com`
- Password: `admin123`

**Distributor Account:**
- Email: `distributor@sdms.com`
- Password: `dist123`

⚠️ **IMPORTANT**: Change these credentials immediately after first login.

## 📁 Project Structure

See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for detailed architecture.

```
├── app/                      # Next.js App Router
│   ├── admin/               # Admin dashboard pages
│   ├── distributor/         # Distributor pages
│   ├── api/                 # API routes
│   └── contexts/            # React contexts
├── components/              # Reusable components
├── lib/                     # Utility functions
├── prisma/                  # Database (PostgreSQL)
├── public/                  # Static assets
├── types/                   # TypeScript types
└── middleware.ts            # Route protection
```

## 🗄️ Database Schema

See [DATABASE.md](./DATABASE.md) for complete database documentation.

### Models
- **User**: Authentication and user profiles
- **Distributor**: Distributor-specific data and settings
- **Shop**: Shop information with GPS coordinates
- **ShopAssignment**: Many-to-many relationship between distributors and shops
- **Visit**: Visit logs with GPS tracking
- **LedgerEntry**: Financial transactions (khata entries)
- **Settings**: System-wide settings

**Database**: PostgreSQL (Neon) - Serverless, auto-scaling, with built-in connection pooling.

## 📊 API Endpoints

### Authentication
- `POST /api/auth/signin` - User login
- `POST /api/auth/signout` - User logout

### Admin APIs
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET/POST /api/admin/distributors` - Manage distributors
- `GET/POST /api/admin/shops` - Manage shops
- `GET /api/admin/visits` - View all visits
- `GET /api/admin/inactive-shops` - Inactive shop alerts
- `GET/POST /api/admin/settings` - System settings

### Distributor APIs
- `GET /api/distributor/shops` - Assigned shops
- `POST /api/distributor/visits` - Log visit
- `GET/POST /api/distributor/ledger` - Ledger entries
- `GET/POST /api/distributor/profile-image` - Profile management

## 🔒 Security Features

- Server-side route protection with middleware
- Bcrypt password hashing (12 rounds)
- JWT-based sessions
- Environment variable validation
- SQL injection protection via Prisma ORM
- Input validation with Zod schemas

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Test Prisma connection
npx prisma db pull

# Check migration status
npx prisma migrate status
```

### Application Not Starting
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📝 Development Commands

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm start               # Start production server

# Database
npm run db:migrate      # Run migrations
npm run db:seed         # Seed database
npm run db:studio       # Open Prisma Studio
npm run db:push         # Push schema changes

# Linting
npm run lint            # Run ESLint
```

## 🚀 Production Deployment

### 1. Build the application
```bash
npm run build
```

### 2. Set production environment variables
```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_SECRET="your-production-secret"
NEXTAUTH_URL="https://your-domain.com"
NEXT_PUBLIC_APP_URL="https://your-domain.com"
NODE_ENV="production"
```

### 3. Run migrations
```bash
npx prisma migrate deploy
```

### 4. Start the server
```bash
npm start
```

## 📚 Documentation

- [SETUP.md](./SETUP.md) - Complete installation and setup guide
- [DATABASE.md](./DATABASE.md) - Database configuration and management
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) - Architecture and file organization
- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - API endpoints reference
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Production deployment guide
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Contribution guidelines
- [CHANGELOG.md](./CHANGELOG.md) - Version history and updates

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

---

**Built with:** Next.js 16, TypeScript, Prisma, PostgreSQL, NextAuth.js, Tailwind CSS
