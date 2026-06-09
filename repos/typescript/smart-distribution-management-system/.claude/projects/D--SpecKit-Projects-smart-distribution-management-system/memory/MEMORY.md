# Project Memory

## User Preferences

### Next.js Dev Server
- When Next.js dev server shows lock file error (`.next/dev/lock`), automatically delete the lock file without asking
- User finds the lock file error frustrating and wants it handled immediately
- Error message: "Unable to acquire lock at .next/dev/lock, is another instance of next dev running?"
- Action: Delete `.next/dev/lock` and retry the dev server command

### Communication
- User communicates in Urdu/Roman Urdu

## Project Info
- Project: Smart Distribution Management System
- Location: D:\SpecKit Projects\smart distribution management system
- Tech Stack: Next.js 15, Prisma, PostgreSQL (Neon), NextAuth

## Features Implemented

### Database Connector (2026-03-10)
Non-technical admin feature to connect external databases without coding:

**Files Created:**
- `app/admin/database-connector/page.tsx` - UI for connecting databases
- `app/api/admin/database-connector/route.ts` - API for testing/storing connections
- `app/api/admin/sheets-data/route.ts` - API for reading/importing sheet data
- `lib/google-sheets.ts` - Google Sheets utility functions
- `docs/DATABASE_CONNECTOR.md` - Complete documentation

**Features:**
- Connect Neon PostgreSQL via connection string
- Connect Google Sheets via public URL
- Auto-detect tables/sheets and columns
- Store connections securely in database
- Import data from sheets to database
- Admin-only access

**Database Model Added:**
```prisma
model ExternalConnection {
  id               String   @id @default(cuid())
  tenantId         String
  connectionType   String   // 'neon' or 'google-sheets'
  connectionString String
  isActive         Boolean  @default(true)
  metadata         String?  // JSON: tables, sheets, columns
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt
}
```

**Navigation:**
- Added "Database Connector" menu item in admin layout

**Dependencies Added:**
- googleapis package for Google Sheets API
- xlsx package for parsing Excel files

**Recent Updates (2026-03-10):**
- Updated `readPublicSheet()` to use XLSX format instead of CSV (CSV export was empty)
- XLSX parsing works and retrieves file structure
- Added better error handling for empty sheets
- User's test sheet (11pdkTDglChuXGUeumLkAdDlheaJqCIp4saqlMiy5Enc) is accessible but currently empty
- Need to add sample data to sheet for full testing

**AI Prompt Created (2026-03-11):**
- Created comprehensive AI prompt document: `docs/AI_PROMPT_DATABASE_CONNECTOR.md`
- Documents entire database connector architecture and implementation
- Includes future enhancement plan for intelligent auto-sync system
- User wants: Paste Google Sheet URL → Everything auto-configures (columns, templates, two-way sync)
- Next phase: Implement write access, smart column mapping, and real-time two-way sync

### Logo Chatbot & User Onboarding (2026-03-13)
Renamed AI Business Assistant and added professional onboarding guide:

**Files Created:**
- `components/admin/UserOnboarding.tsx` - Right-center onboarding panel

**Files Modified:**
- `components/admin/FloatingChatbot.tsx` - Renamed to "Logo Chatbot"
- `app/admin/layout.tsx` - Added UserOnboarding component
- `lib/tour-config.ts` - Updated all branding references

**Features:**
- Logo Chatbot: Simplified, user-friendly business assistant (bottom-right)
- User Onboarding: 6 collapsible sections with professional English guidance (right-center)
- Sections: Dashboard, Inventory, Orders, Shops, Distributors, Reports
- Each section has 3 step-by-step guides
- Blue color scheme for onboarding, amber for chatbot
- Dismissible with reopen button

**Status:** ✅ Running on localhost:3001
