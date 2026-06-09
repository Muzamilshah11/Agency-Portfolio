# Database Connector Feature

## Overview
Simple Database Connector feature allows non-technical users to connect external databases or Google Sheets to the application without any coding.

## Supported Connections

### 1. Neon Database (PostgreSQL)
Connect your Neon PostgreSQL database using a connection string.

**How to get connection string:**
1. Go to [Neon Console](https://console.neon.tech)
2. Select your project
3. Navigate to "Connection Details"
4. Copy the connection string (format: `postgresql://user:password@host/database`)

**Example:**
```
postgresql://user:password@ep-example-123.aws.neon.tech/neondb
```

### 2. Google Sheets
Connect any public Google Sheet as a database.

**How to setup:**
1. Open your Google Sheet
2. Click "Share" button (top right)
3. Change to "Anyone with the link can view"
4. Copy the URL from browser
5. Paste in Database Connector

**Example URL:**
```
https://docs.google.com/spreadsheets/d/1ABC123xyz/edit
```

## Features

✅ **Auto-detect tables/sheets** - Automatically discovers all tables or sheets
✅ **Auto-detect columns** - Reads column headers automatically
✅ **No coding required** - Simple paste and connect interface
✅ **Multiple connections** - Support both Neon and Google Sheets simultaneously
✅ **Secure storage** - Connection details stored securely in database

## Usage

### Admin Panel
1. Navigate to **Admin Panel → Database Connector**
2. Choose connection type (Neon or Google Sheets)
3. Paste your connection string or URL
4. Click "Connect"
5. View detected tables/sheets and columns

### For Google Sheets
**Important:** Sheet must be publicly accessible (Anyone with link can view)

**Sheet Structure:**
- First row should contain column headers
- Data starts from second row
- Empty cells are treated as null values

**Example Sheet:**
```
| Name          | Phone      | Address        |
|---------------|------------|----------------|
| Ali Shop      | 0300123456 | Karachi        |
| Ahmed Store   | 0321654321 | Lahore         |
```

## Environment Variables

For Google Sheets API (optional, for better performance):
```env
GOOGLE_SHEETS_API_KEY=your_api_key_here
```

For Google Service Account (optional, for private sheets):
```env
GOOGLE_SERVICE_ACCOUNT_KEY={"type":"service_account",...}
```

## Database Schema

Connection details are stored in `ExternalConnection` table:
```prisma
model ExternalConnection {
  id               String   @id @default(cuid())
  tenantId         String
  connectionType   String   // 'neon' or 'google-sheets'
  connectionString String   // Connection string or URL
  isActive         Boolean  @default(true)
  metadata         String?  // JSON: tables, sheets, columns
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt
}
```

## API Endpoints

### POST /api/admin/database-connector
Test and store new connection

**Request:**
```json
{
  "type": "google-sheets",
  "connectionString": "https://docs.google.com/spreadsheets/d/..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Successfully connected",
  "sheets": ["Sheet1", "Sheet2"],
  "columns": {
    "Sheet1": ["Name", "Phone", "Address"]
  }
}
```

### GET /api/admin/database-connector
Get all active connections for current tenant

**Response:**
```json
{
  "connections": [
    {
      "id": "abc123",
      "connectionType": "google-sheets",
      "metadata": "{...}",
      "createdAt": "2026-03-10T00:00:00Z"
    }
  ]
}
```

## Security Notes

⚠️ **Important:**
- Connection strings contain sensitive credentials
- In production, encrypt connection strings before storing
- Use environment variables for API keys
- Limit access to admin users only
- Regularly rotate credentials

## Troubleshooting

### Google Sheets Connection Failed
- ✅ Check if sheet is publicly accessible
- ✅ Verify URL format is correct
- ✅ Make sure sheet has data in first row (headers)

### Neon Connection Failed
- ✅ Verify connection string format
- ✅ Check database is running
- ✅ Ensure credentials are correct
- ✅ Check network/firewall settings

## Future Enhancements

- [ ] Support for MySQL databases
- [ ] Support for MongoDB
- [ ] Data sync scheduling
- [ ] Two-way sync (read/write)
- [ ] Connection encryption
- [ ] Connection health monitoring
- [ ] Automatic schema mapping

## Support

For issues or questions, contact your system administrator.
