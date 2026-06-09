# Data Model: Neon DB E-Commerce Platform

## Entities

### Product
| Field | Type | Constraints |
|-------|------|-----------|
| id | String (cuid) | Primary key, auto-generated |
| name | String | Required, max 255 chars |
| slug | String | Required, unique, URL-safe |
| description | String | Required, text |
| price | Decimal(10,2) | Required, positive |
| images | String[] | Optional, array of URLs |
| category | String | Required |
| inventory | Int | Required, non-negative |
| createdAt | DateTime | Auto-generated |
| updatedAt | DateTime | Auto-updated |

**Relationships**: Has many OrderItems

### Order
| Field | Type | Constraints |
|-------|------|-----------|
| id | String (cuid) | Primary key, auto-generated |
| trackingId | String | Required, unique, alphanumeric |
| customer | JSON | Required: {name, email, address, phone} |
| items | OrderItem[] | Required, at least 1 |
| status | String | Enum: PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED |
| total | Decimal(10,2) | Required, calculated |
| createdAt | DateTime | Auto-generated |
| updatedAt | DateTime | Auto-updated |

**Relationships**: Has many OrderItems

**State Transitions**:
```
PENDING → PROCESSING → SHIPPED → DELIVERED
    ↓         ↓          ↓
   CANCELLED  CANCELLED  CANCELLED
```

### OrderItem
| Field | Type | Constraints |
|-------|------|-----------|
| id | String (cuid) | Primary key |
| orderId | String | Foreign key to Order |
| productId | String | Foreign key to Product |
| quantity | Int | Required, positive |
| price | Decimal(10,2) | Required, at purchase time |

**Relationships**: Belongs to Order, Belongs to Product

### Admin
| Field | Type | Constraints |
|-------|------|-----------|
| id | String (cuid) | Primary key |
| email | String | Required, unique |
| password | String | Hashed bcrypt |
| name | String | Optional |
| createdAt | DateTime | Auto-generated |

## Validation Rules

1. **Product**: name required, price > 0, inventory >= 0
2. **Order**: trackingId = UUID format, customer email required, at least 1 item
3. **OrderItem**: quantity > 0, price >= product's price
4. **Admin**: email valid format, password min 8 chars

## Database (Neon DB)

- Provider: PostgreSQL (via Prisma)
- Connection: Serverless pooling for Neon
- Indexes: slug (Product), trackingId (Order), email (Admin)