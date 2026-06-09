# AI Prompt: Google Sheets Auto-Sync Database Connector

## Project Context
**Smart Distribution Management System** - A multi-tenant SaaS platform for wholesale distribution businesses built with Next.js 15, Prisma, PostgreSQL (Neon), and NextAuth.

## Current Implementation Overview

### What Already Exists (As of 2026-03-11)

#### 1. Database Schema
```prisma
model ExternalConnection {
  id               String   @id @default(cuid())
  tenantId         String
  connectionType   String   // 'neon' or 'google-sheets'
  connectionString String   // Connection URL
  isActive         Boolean  @default(true)
  metadata         String?  // JSON: {tables, sheets, columns}
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt
}
```

#### 2. Core Files Structure
```
lib/google-sheets.ts          → Google Sheets utility functions
app/api/admin/database-connector/route.ts  → Connection testing & storage
app/api/admin/sheets-data/route.ts         → Fetch & import sheet data
app/admin/database-connector/page.tsx      → Admin UI for connections
docs/DATABASE_CONNECTOR.md                 → Documentation
```

#### 3. Current Features
✅ **Connect Google Sheets** - User pastes public sheet URL
✅ **Auto-detect structure** - Reads headers and rows from sheet
✅ **Store connection** - Saves connection in database per tenant
✅ **Read-only access** - Fetches data from public sheets (XLSX format)
✅ **Manual import** - POST endpoint to import sheet data to Prisma DB

#### 4. Current Flow
```
1. Admin pastes Google Sheet URL
2. System validates & reads sheet structure
3. Connection stored in ExternalConnection table
4. GET /api/admin/sheets-data → Fetches current sheet data
5. POST /api/admin/sheets-data → Manually imports to Prisma DB
```

#### 5. Key Functions (lib/google-sheets.ts)
- `extractSheetId(url)` - Extracts sheet ID from URL
- `readPublicSheet(url)` - Reads public sheet via XLSX export
- `sheetDataToObjects(data)` - Converts rows to JSON objects
- `getSpreadsheetInfo(id)` - Gets sheet metadata (requires auth)
- `readSheetData(id, name)` - Reads specific sheet (requires auth)

#### 6. Current Limitations
❌ **Read-only** - Cannot write back to Google Sheets
❌ **Public sheets only** - Requires "Anyone with link" permission
❌ **Manual mapping** - Hardcoded column mapping in import logic
❌ **No auto-sync** - Data doesn't automatically update
❌ **Single direction** - Sheet → App only, not App → Sheet

---

## New Requirement: Intelligent Auto-Sync System

### User's Vision
**"Non-technical user sirf Google Sheet ka link paste kare, baaki sab automatic ho jaye"**

### Expected Behavior

#### Phase 1: Smart Sheet Setup (Auto-Template Creation)
```
User Action: Pastes Google Sheet URL

System Should:
1. Check if sheet is empty or has data
2. If EMPTY:
   - Auto-create template with required columns
   - Add column headers based on app features
   - Add sample row (optional)
3. If HAS DATA:
   - Intelligently map existing columns to app fields
   - Use fuzzy matching (e.g., "Product" → "name", "Price" → "price")
   - Fill missing columns automatically
4. Store column mapping in metadata
```

**Example Auto-Template for Products:**
```
| Product Name | Brand | Category | Price | Stock | Description |
|--------------|-------|----------|-------|-------|-------------|
| Sample Item  | ABC   | General  | 100   | 50    | Demo product|
```

#### Phase 2: Two-Way Real-Time Sync
```
Sheet → App (Read):
- When user views products page → Fetch from sheet in real-time
- No data stored in Prisma (or cached temporarily)
- Always show latest sheet data

App → Sheet (Write):
- When user adds product in app → Append row to sheet
- When user updates product → Update specific row in sheet
- When user deletes product → Delete row from sheet
```

#### Phase 3: Smart Column Mapping
```
System should understand:
- "Product" = "Product Name" = "Item" = "name" field
- "Price" = "Cost" = "Rate" = "price" field
- "Phone" = "Contact" = "Mobile" = "phone" field
- "Owner" = "Owner Name" = "Shop Owner" = "ownerName" field

Use AI/fuzzy matching to auto-map columns
Store mapping in ExternalConnection.metadata
```

#### Phase 4: Multi-Entity Support
```
Support all main entities:
- Shops (name, ownerName, phone, address)
- Products (name, brand, category, price)
- Distributors (name, phone, visitThreshold)
- Ledger Entries (shopId, amount, description)

Each entity can have its own sheet or tab
Auto-detect which sheet corresponds to which entity
```

---

## Technical Implementation Guide

### Step 1: Enable Write Access to Google Sheets

**Current:** Using public XLSX export (read-only)
**Needed:** Google Sheets API with write permissions

#### Option A: Service Account (Recommended for SaaS)
```env
GOOGLE_SERVICE_ACCOUNT_KEY={
  "type": "service_account",
  "project_id": "...",
  "private_key": "...",
  "client_email": "..."
}
```

**Setup:**
1. Create Google Cloud Project
2. Enable Google Sheets API
3. Create Service Account
4. Download JSON key
5. User shares sheet with service account email

#### Option B: OAuth 2.0 (Better UX)
```env
GOOGLE_CLIENT_ID=xxx
GOOGLE_CLIENT_SECRET=xxx
```

**Setup:**
1. User clicks "Connect Google Sheets"
2. OAuth popup → User grants permissions
3. Store access token per tenant
4. Use token for read/write operations

### Step 2: Update lib/google-sheets.ts

Add new functions:
```typescript
// Write operations
export async function writeSheetRow(spreadsheetId: string, sheetName: string, values: any[])
export async function updateSheetRow(spreadsheetId: string, sheetName: string, rowIndex: number, values: any[])
export async function deleteSheetRow(spreadsheetId: string, sheetName: string, rowIndex: number)
export async function createSheetTemplate(spreadsheetId: string, sheetName: string, headers: string[])

// Smart mapping
export async function detectColumnMapping(headers: string[], entityType: 'shop' | 'product' | 'distributor')
export async function autoMapColumns(sheetHeaders: string[], requiredFields: string[])
```

### Step 3: Create Unified Data Layer

**New file:** `lib/data-source.ts`
```typescript
// Abstraction layer that checks:
// 1. Is Google Sheet connected?
// 2. If yes → Fetch from sheet
// 3. If no → Fetch from Prisma (demo data)

export async function getShops(tenantId: string)
export async function getProducts(tenantId: string)
export async function createShop(tenantId: string, data: ShopInput)
export async function updateShop(tenantId: string, id: string, data: ShopInput)
export async function deleteShop(tenantId: string, id: string)
```

### Step 4: Update All API Routes

**Pattern for every entity:**
```typescript
// app/api/shops/route.ts
export async function GET(request: NextRequest) {
  const tenantId = await getTenantId()

  // Check if Google Sheet is connected
  const connection = await getActiveConnection(tenantId, 'google-sheets')

  if (connection) {
    // Fetch from Google Sheet
    return await fetchFromSheet(connection, 'shops')
  } else {
    // Fetch from Prisma (demo data)
    return await prisma.shop.findMany({ where: { tenantId } })
  }
}

export async function POST(request: NextRequest) {
  const tenantId = await getTenantId()
  const body = await request.json()

  const connection = await getActiveConnection(tenantId, 'google-sheets')

  if (connection) {
    // Write to Google Sheet
    return await appendToSheet(connection, 'shops', body)
  } else {
    // Write to Prisma
    return await prisma.shop.create({ data: { ...body, tenantId } })
  }
}
```

### Step 5: Smart Template Creation

**New API:** `POST /api/admin/database-connector/setup-template`
```typescript
// When user connects empty sheet:
1. Detect entity type (shops, products, etc.)
2. Get required columns from Prisma schema
3. Create headers in sheet
4. Optionally add sample data
5. Store column mapping in metadata
```

### Step 6: Column Mapping Intelligence

**New file:** `lib/column-mapper.ts`
```typescript
const FIELD_ALIASES = {
  name: ['name', 'product name', 'item', 'product', 'shop name', 'title'],
  price: ['price', 'cost', 'rate', 'amount', 'mrp'],
  phone: ['phone', 'contact', 'mobile', 'number', 'tel'],
  ownerName: ['owner', 'owner name', 'shop owner', 'proprietor'],
  address: ['address', 'location', 'area', 'place']
}

export function mapColumns(sheetHeaders: string[], entityType: string) {
  // Use fuzzy matching to map sheet columns to Prisma fields
  // Return mapping object: { sheetColumn: prismaField }
}
```

---

## Database Schema Updates

### Update ExternalConnection.metadata structure
```json
{
  "sheets": ["Sheet1", "Products", "Shops"],
  "entityMapping": {
    "Sheet1": "shops",
    "Products": "products"
  },
  "columnMapping": {
    "shops": {
      "Shop Name": "name",
      "Owner": "ownerName",
      "Contact": "phone",
      "Location": "address"
    },
    "products": {
      "Product": "name",
      "Brand Name": "brand",
      "Price": "price"
    }
  },
  "syncMode": "realtime",
  "lastSyncAt": "2026-03-11T00:00:00Z"
}
```

---

## API Endpoints to Create/Update

### New Endpoints
```
POST   /api/admin/database-connector/setup-template
  → Auto-create sheet template with required columns

POST   /api/admin/database-connector/map-columns
  → Intelligently map existing columns to app fields

GET    /api/admin/database-connector/sync-status
  → Check sync status and last sync time

POST   /api/admin/database-connector/force-sync
  → Manually trigger sync from sheet to app
```

### Update Existing Endpoints
```
GET    /api/shops → Check connection, fetch from sheet or Prisma
POST   /api/shops → Check connection, write to sheet or Prisma
PUT    /api/shops/[id] → Update in sheet or Prisma
DELETE /api/shops/[id] → Delete from sheet or Prisma

(Same pattern for /api/products, /api/distributors, etc.)
```

---

## UI/UX Flow

### Connection Setup Flow
```
1. User: Pastes Google Sheet URL
2. System: "Checking sheet..."
3. System: Detects empty sheet
4. System: "Sheet is empty. Would you like to auto-setup?"
   [Auto-Setup] [Manual Setup]
5. User: Clicks "Auto-Setup"
6. System: Creates template with columns
7. System: "✓ Template created! You can now add data."
8. System: Shows preview of sheet structure
9. User: Clicks "Activate Sync"
10. System: "✓ Connected! All data will sync automatically."
```

### Data Entry Flow (After Connection)
```
User adds product in app:
1. Fills form (Name, Brand, Price)
2. Clicks "Save"
3. System writes to Google Sheet (new row)
4. System shows success message
5. Data immediately visible in sheet

User edits in Google Sheet:
1. Opens sheet, changes price
2. Refreshes app
3. Updated price shows in app
```

---

## Security Considerations

### 1. Authentication
- Use OAuth 2.0 for user-owned sheets
- Service Account for shared sheets
- Store tokens encrypted in database

### 2. Permissions
- Request minimum required scopes
- `https://www.googleapis.com/auth/spreadsheets` (read/write)
- Validate tenant access before operations

### 3. Rate Limiting
- Google Sheets API: 100 requests/100 seconds/user
- Implement caching for read operations
- Batch write operations

### 4. Data Validation
- Validate all data before writing to sheet
- Sanitize user input to prevent injection
- Handle malformed sheet data gracefully

---

## Error Handling

### Common Scenarios
```
1. Sheet deleted → Show error, disable connection
2. Permissions revoked → Prompt re-authentication
3. Column structure changed → Auto-detect and update mapping
4. Network error → Retry with exponential backoff
5. Rate limit exceeded → Queue operations, process later
```

---

## Testing Checklist

### Phase 1: Read Operations
- [ ] Connect empty public sheet
- [ ] Connect sheet with existing data
- [ ] Auto-detect columns correctly
- [ ] Fetch data and display in app
- [ ] Handle empty sheets gracefully

### Phase 2: Write Operations
- [ ] Add new row to sheet from app
- [ ] Update existing row from app
- [ ] Delete row from app
- [ ] Verify data appears in sheet immediately

### Phase 3: Smart Mapping
- [ ] Test with different column names
- [ ] Verify fuzzy matching works
- [ ] Handle missing columns
- [ ] Handle extra columns in sheet

### Phase 4: Multi-Tenant
- [ ] Each tenant has separate connection
- [ ] Data isolation between tenants
- [ ] Multiple sheets per tenant

---

## Performance Optimization

### 1. Caching Strategy
```typescript
// Cache sheet data for 30 seconds
const CACHE_TTL = 30000
const sheetCache = new Map()

export async function getCachedSheetData(connectionId: string) {
  const cached = sheetCache.get(connectionId)
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data
  }
  // Fetch fresh data
}
```

### 2. Batch Operations
```typescript
// Instead of writing one row at a time:
// Batch multiple operations and write together
export async function batchWriteToSheet(operations: Operation[]) {
  // Collect all writes
  // Execute in single API call
}
```

### 3. Background Sync
```typescript
// Use cron job or webhook for periodic sync
// Instead of real-time for every operation
export async function scheduledSync(tenantId: string) {
  // Sync every 5 minutes
}
```

---

## Future Enhancements

### Phase 5: Advanced Features
- [ ] Conflict resolution (app vs sheet changes)
- [ ] Version history and rollback
- [ ] Multi-sheet support (tabs for different entities)
- [ ] Excel file upload support
- [ ] CSV import/export
- [ ] Webhook notifications on sheet changes
- [ ] Offline mode with sync queue
- [ ] Data validation rules in sheet
- [ ] Conditional formatting sync
- [ ] Formula support

---

## Example Implementation Code

### Smart Column Mapper
```typescript
// lib/column-mapper.ts
export function intelligentColumnMapping(
  sheetHeaders: string[],
  entityType: 'shop' | 'product' | 'distributor'
): Record<string, string> {
  const fieldAliases = {
    shop: {
      name: ['name', 'shop name', 'shop', 'store name', 'store'],
      ownerName: ['owner', 'owner name', 'proprietor', 'shop owner'],
      phone: ['phone', 'contact', 'mobile', 'number', 'tel', 'phone number'],
      address: ['address', 'location', 'area', 'place', 'city']
    },
    product: {
      name: ['name', 'product', 'product name', 'item', 'item name'],
      brand: ['brand', 'brand name', 'company', 'manufacturer'],
      price: ['price', 'cost', 'rate', 'amount', 'mrp', 'selling price'],
      category: ['category', 'type', 'group', 'class']
    }
  }

  const mapping: Record<string, string> = {}
  const aliases = fieldAliases[entityType]

  for (const [field, possibleNames] of Object.entries(aliases)) {
    for (const header of sheetHeaders) {
      const normalized = header.toLowerCase().trim()
      if (possibleNames.includes(normalized)) {
        mapping[header] = field
        break
      }
    }
  }

  return mapping
}
```

### Data Source Abstraction
```typescript
// lib/data-source.ts
export async function getShops(tenantId: string) {
  const connection = await prisma.externalConnection.findFirst({
    where: { tenantId, connectionType: 'google-sheets', isActive: true }
  })

  if (connection) {
    // Fetch from Google Sheet
    const sheetData = await readPublicSheet(connection.connectionString)
    const metadata = JSON.parse(connection.metadata || '{}')
    const mapping = metadata.columnMapping?.shops || {}

    return sheetData.rows.map(row => {
      const shop: any = {}
      sheetData.headers.forEach((header, index) => {
        const field = mapping[header]
        if (field) {
          shop[field] = row[index]
        }
      })
      return shop
    })
  } else {
    // Fetch from Prisma (demo data)
    return await prisma.shop.findMany({ where: { tenantId } })
  }
}
```

---

## Summary for AI

**When implementing Google Sheets auto-sync:**

1. **Enable write access** via Service Account or OAuth
2. **Create abstraction layer** that checks connection and routes to sheet or Prisma
3. **Implement smart column mapping** with fuzzy matching
4. **Auto-create templates** for empty sheets
5. **Update all CRUD APIs** to support both data sources
6. **Add caching** to reduce API calls
7. **Handle errors gracefully** with fallbacks
8. **Test thoroughly** with different sheet structures
9. **Document for users** with clear setup instructions
10. **Maintain security** with proper authentication and validation

**Key Principle:** User should only paste sheet URL, everything else should be automatic and intelligent.
