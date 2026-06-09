# Multi-Tenant AI Chatbot System - Setup Guide

## Overview
This system now supports:
1. **Multi-tenant architecture** - Each admin has isolated data
2. **AI Chatbot** - NLP-based assistant that understands brands/products
3. **Data Reset** - Tenant-specific data cleanup options

## Database Migration Steps

### Step 1: Run the migration
```bash
cd "d:\SpecKit Projects\smart distribution management system"
npx prisma db push
```

### Step 2: Run data migration (if you have existing data)
Execute the SQL in `prisma/migrations/20260309_add_multi_tenant_ai/data_migration.sql` manually in your database.

### Step 3: Generate Prisma Client
```bash
npx prisma generate
```

## Features Added

### 1. Multi-Tenant System
- **Tenant Model**: Each business is isolated
- **Automatic Isolation**: All queries filtered by tenantId
- **Data Privacy**: One admin cannot see another admin's data

### 2. AI Chatbot (`/admin/ai-assistant`)
**Capabilities:**
- Understands brand names naturally (e.g., "Show me Coca Cola sales")
- Analyzes business performance
- Provides actionable insights
- Remembers conversation context
- Suggests follow-up questions

**Example Queries:**
- "Which shops buy Pepsi products?"
- "Show top performing distributors"
- "Analyze collection trends this month"
- "Which brands are most popular?"

### 3. Data Reset Panel
**Reset Options:**
- All Data (complete reset)
- Shops only
- Distributors only
- Products & Brands
- Ledger entries
- Visit records
- Chat history

**Safety Features:**
- Password confirmation required
- Shows record counts before reset
- Tenant-isolated (only your data)

## API Endpoints

### Chatbot
```
POST /api/admin/chatbot
Body: { action: "chat", message: "your question" }

GET /api/admin/chatbot
Returns: Chat history
```

### Data Reset
```
POST /api/admin/data-reset
Body: { resetType: "all|shops|distributors|products|ledger|visits|chat", confirmPassword: "password" }

GET /api/admin/data-reset
Returns: Data counts
```

### Brands
```
POST /api/admin/brands
Body: { brandName: "Coca Cola", products: [...] }

GET /api/admin/brands
Returns: All brands with products
```

## Environment Variables
Make sure you have:
```env
GEMINI_API_KEY=your_gemini_api_key
DATABASE_URL=your_database_url
```

## Usage

### Adding Brands/Products
```javascript
// Via API
fetch('/api/admin/brands', {
  method: 'POST',
  body: JSON.stringify({
    brandName: 'Coca Cola',
    products: [
      { name: 'Coke 1.5L', category: 'Beverages', price: 150 },
      { name: 'Sprite 1.5L', category: 'Beverages', price: 140 }
    ]
  })
})
```

### Chatting with AI
```javascript
fetch('/api/admin/chatbot', {
  method: 'POST',
  body: JSON.stringify({
    action: 'chat',
    message: 'Show me Coca Cola sales performance'
  })
})
```

### Resetting Data
```javascript
fetch('/api/admin/data-reset', {
  method: 'POST',
  body: JSON.stringify({
    resetType: 'shops',
    confirmPassword: 'your_password'
  })
})
```

## How Multi-Tenant Works

1. **User Login**: User belongs to a tenant
2. **Automatic Filtering**: All queries include `tenantId`
3. **Data Isolation**: Tenant A cannot access Tenant B's data
4. **Reset Safety**: Reset only affects your tenant's data

## Next Steps

1. Run database migrations
2. Create your first tenant (or use default-tenant-001)
3. Add brands and products
4. Start chatting with AI assistant
5. Use data reset when switching businesses

## Notes

- The AI chatbot learns from your business data
- Chat history is saved per tenant
- Data reset requires password confirmation
- All operations are tenant-isolated for security
