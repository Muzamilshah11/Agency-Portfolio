# API Documentation

## 🔌 API Endpoints Overview

Base URL: `http://localhost:3000/api`

All API endpoints require authentication via NextAuth.js session cookies.

---

## 🔐 Authentication

### POST `/api/auth/signin`
Login user with credentials.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "user": {
    "id": "clx...",
    "email": "user@example.com",
    "name": "User Name",
    "role": "ADMIN"
  }
}
```

### POST `/api/auth/signout`
Logout current user.

---

## 👨‍💼 Admin APIs

### Dashboard

#### GET `/api/admin/dashboard`
Get admin dashboard statistics.

**Response:**
```json
{
  "totalDistributors": 10,
  "activeDistributors": 8,
  "totalShops": 150,
  "totalVisitsToday": 45,
  "totalVisitsThisWeek": 280,
  "inactiveShops": 12,
  "recentVisits": [...],
  "topDistributors": [...]
}
```

---

### Distributors

#### GET `/api/admin/distributors`
Get all distributors.

**Response:**
```json
{
  "distributors": [
    {
      "id": "clx...",
      "userId": "clx...",
      "visitThreshold": 7,
      "isActive": true,
      "user": {
        "name": "John Doe",
        "email": "john@example.com",
        "phone": "+92300..."
      },
      "_count": {
        "shopAssignments": 15,
        "visits": 120
      }
    }
  ]
}
```

#### POST `/api/admin/distributors`
Create new distributor.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure123",
  "phone": "+923001234567",
  "visitThreshold": 7
}
```

#### PATCH `/api/admin/distributors/[id]`
Update distributor.

#### DELETE `/api/admin/distributors/[id]`
Delete distributor.

---

### Shops

#### GET `/api/admin/shops`
Get all shops with pagination.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 50)
- `search` (optional): Search by name or owner

#### POST `/api/admin/shops`
Create new shop.

**Request Body:**
```json
{
  "name": "ABC Store",
  "ownerName": "Ali Khan",
  "phone": "+923001234567",
  "address": "Street 1, City",
  "latitude": 31.5204,
  "longitude": 74.3587
}
```

#### POST `/api/admin/shops/[id]/assign`
Assign shop to distributor.

**Request Body:**
```json
{
  "distributorId": "clx..."
}
```

---

### Visits

#### GET `/api/admin/visits`
Get all visits with filters.

**Query Parameters:**
- `distributorId` (optional): Filter by distributor
- `shopId` (optional): Filter by shop
- `startDate` (optional): Start date filter
- `endDate` (optional): End date filter

---

### Ledger

#### GET `/api/admin/ledger/summary`
Get ledger summary statistics.

---

### Settings

#### GET `/api/admin/settings`
Get system settings.

#### POST `/api/admin/settings`
Update system settings.

---

## 📦 Distributor APIs

### Shops

#### GET `/api/distributor/shops`
Get assigned shops for current distributor.

---

### Visits

#### POST `/api/distributor/visits`
Log a new visit.

**Request Body:**
```json
{
  "shopId": "clx...",
  "latitude": 31.5204,
  "longitude": 74.3587,
  "notes": "Regular visit"
}
```

---

### Ledger

#### GET `/api/distributor/ledger`
Get all ledger entries.

#### POST `/api/distributor/ledger`
Create new ledger entry.

#### GET `/api/distributor/ledger/[shopId]`
Get ledger entries for specific shop.

---

### Profile

#### POST `/api/distributor/profile-image`
Upload profile image (multipart/form-data).

---

## 🏥 Health Check

#### GET `/api/health`
Check API health status.

---

## 🔒 Authentication & Authorization

### Session-Based Auth
All endpoints use NextAuth.js session cookies.

### Role-Based Access
- **Admin routes** (`/api/admin/*`): Require `role: "ADMIN"`
- **Distributor routes** (`/api/distributor/*`): Require `role: "DISTRIBUTOR"`

---

## ⚠️ Error Responses

### Standard Error Format
```json
{
  "error": "Error message"
}
```

### Common Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

**Last Updated**: March 2026
