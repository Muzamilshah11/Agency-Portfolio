# LuxeCarry - Premium E-Commerce Store Specification

## 1. Project Overview

**Project Name:** LuxeCarry
**Type:** Full-stack e-commerce web application
**Core Functionality:** Premium e-commerce store for luxury handbags and men's wallets with secure admin panel
**Target Users:** Affluent consumers seeking high-end leather accessories, and store administrators managing inventory

---

## 2. Technology Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Animations:** Framer Motion
- **Database:** Neon DB (PostgreSQL) with Prisma serverless pooling
- **Client State:** Zustand
- **Email:** Resend
- **Authentication:** NextAuth.js with credentials provider
- **Payments:** (Ready for Stripe integration)

---

## 3. UI/UX Specification

### 3.1 Color Palette

| Role | Color | Hex Code |
|------|-------|---------|
| Primary Dark | Deep Maroon | `#4A0E1A` |
| Primary Accent | Rich Burgundy | `#6B1B2A` |
| Secondary | Navy | `#1A2744` |
| Tertiary | Olive | `#3D4A2D` |
| Accent Gold | Metallic Gold | `#C9A227` |
| Background | Off-White | `#FAF8F5` |
| Surface | Warm White | `#FFFEF9` |
| Text Primary | Charcoal | `#1A1A1A` |
| Text Secondary | Slate | `#5A5A5A` |
| Border | Light Taupe | `#E8E4DE` |

### 3.2 Typography

| Element | Font | Weight | Size |
|---------|------|--------|------|
| Display | Playfair Display | 700 | 48px |
| H1 | Playfair Display | 600 | 36px |
| H2 | Playfair Display | 600 | 28px |
| H3 | Playfair Display | 500 | 22px |
| Body | DM Sans | 400 | 16px |
| Body Small | DM Sans | 400 | 14px |
| Button | DM Sans | 500 | 14px |
| Caption | DM Sans | 400 | 12px |

### 3.3 Spacing System

- Base unit: 4px
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128

### 3.4 Layout Structure

**Public Routes:**
- `/` - Homepage with hero, featured products, brand story
- `/shop` - Product catalog with filters
- `/shop/[category]` - Category filtered products
- `/product/[slug]` - Product detail page
- `/cart` - Shopping cart
- `/checkout` - Checkout flow
- `/about` - Brand story
- `/contact` - Contact page

**Admin Routes (Protected):**
- `/admin` - Dashboard
- `/admin/products` - Product management
- `/admin/products/new` - Add product
- `/admin/products/[id]/edit` - Edit product
- `/admin/orders` - Order management
- `/admin/customers` - Customer management

### 3.5 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### 3.6 Component Specifications

**Header:**
- Fixed position, transparent on hero, solid on scroll
- Logo (left), Navigation (center), Actions (right: cart, user)
- Height: 72px desktop, 64px mobile
- Background transitions with backdrop blur

**Product Card:**
- Aspect ratio: 4:5 for images
- Hover: subtle scale (1.02), shadow elevation
- Quick view button appears on hover
- Price with optional sale pricing
- Category tag in corner

**Buttons:**
- Primary: Deep Maroon background, white text
- Secondary: Transparent with Deep Maroon border
- Ghost: Text only with underline on hover
- Height: 44px (default), 36px (small), 52px (large)
- Border radius: 4px (subtle, elegant)

**Form Inputs:**
- Height: 48px
- Border: 1px solid Light Taupe
- Focus: 2px Deep Maroon outline
- Label above, full width

---

## 4. Database Schema (Prisma)

### Models

```prisma
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  password      String
  name          String?
  role          Role      @default(CUSTOMER)
  createdAt    DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  orders        Order[]
  cartItems     CartItem[]
}

enum Role {
  CUSTOMER
  ADMIN
}

model Category {
  id          String    @id @default(cuid())
  name        String    @unique
  slug        String    @unique
  description String?
  image       String?
  products    Product[]
  createdAt   DateTime  @default(now())
}

model Product {
  id          String      @id @default(cuid())
  name        String
  slug        String      @unique
  description String      @db.Text
  price       Decimal     @db.Decimal(10, 2)
  salePrice   Decimal?    @db.Decimal(10, 2)
  images      String[]
  categoryId  String
  category    Category    @relation(fields: [categoryId], references: [id])
  inventory  Int         @default(0)
  featured    Boolean     @default(false)
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
  orderItems  OrderItem[]
  cartItems   CartItem[]
}

model Order {
  id              String      @id @default(cuid())
  userId          String
  user            User        @relation(fields: [userId], references: [id])
  status          OrderStatus @default(PENDING)
  total           Decimal      @db.Decimal(10, 2)
  shippingAddress Json
  billingAddress Json
  items           OrderItem[]
  createdAt       DateTime    @default(now())
  updatedAt       DateTime    @updatedAt
}

enum OrderStatus {
  PENDING
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
}

model OrderItem {
  id        String  @id @default(cuid())
  orderId   String
  order    Order   @relation(fields: [orderId], references: [id])
  productId String
  product  Product @relation(fields: [productId], references: [id])
  quantity Int
  price    Decimal @db.Decimal(10, 2)
}

model CartItem {
  id        String  @id @default(cuid())
  userId    String
  user     User    @relation(fields: [userId], references: [id])
  productId String
  product  Product @relation(fields: [productId], references: [id])
  quantity Int      @default(1)
  createdAt DateTime @default(now())

  @@unique([userId, productId])
}
```

---

## 5. Functionality Specification

### 5.1 Public Features

**Homepage:**
- Hero section with featured product image, headline, CTA
- Category showcase (Handbags, Wallets)
- Featured products carousel
- Brand story excerpt
- Newsletter signup

**Product Catalog:**
- Grid display (4 columns desktop, 2 tablet, 1 mobile)
- Filter by category, price range
- Sort by: newest, price low-high, price high-low
- Pagination or infinite scroll
- SEO: server-rendered with metadata

**Product Detail:**
- High-resolution image gallery with zoom
- Product info: name, price, description
- Size/material options if applicable
- Add to cart with quantity
- Related products

**Shopping Cart:**
- Line items with quantity adjusters
- Remove item option
- Subtotal calculation
- Proceed to checkout CTA

**Checkout:**
- Guest checkout option
- Shipping address form
- Order summary
- (Payment integration ready)

### 5.2 Admin Features

**Dashboard:**
- Sales overview cards
- Recent orders list
- Quick actions

**Product Management:**
- CRUD operations for products
- Bulk actions
- Image upload
- Inventory tracking

**Order Management:**
- Order list with status filters
- Order detail view
- Status update

### 5.3 Authentication

- Credentials-based login
- Session management with NextAuth.js
- Protected routes via middleware
- Role-based access (customer/admin)

### 5.4 Email (Resend)

- Order confirmation
- Shipping updates
- Contact form submissions

---

## 6. API Routes & Server Actions

### Server Actions
- `createOrder` - Process checkout
- `addToCart` - Add item to cart
- `updateCartItem` - Modify quantity
- `removeFromCart` - Remove item
- `createProduct` - Admin product creation
- `updateProduct` - Admin product update
- `deleteProduct` - Admin product deletion
- `subscribeNewsletter` - Email signup

### API Routes
- `POST /api/auth/[...nextauth]` - NextAuth handler
- `POST /api/resend/contact` - Contact email
- `POST /api/resend/order` - Order confirmation

---

## 7. Middleware Protection

- `/admin/*` routes protected - require ADMIN role
- `/api/admin/*` routes protected
- Session validation on every request

---

## 8. Acceptance Criteria

### Visual
- [ ] Homepage loads with hero, categories, featured section
- [ ] Color scheme matches Deep Maroon, Navy, Olive, Gold palette
- [ ] Typography uses Playfair Display and DM Sans
- [ ] Product cards display correctly with hover effects
- [ ] Responsive layout works on mobile/tablet/desktop

### Functional
- [ ] Products display from database
- [ ] Add to cart works
- [ ] Cart persists across sessions (database-backed)
- [ ] Checkout creates order
- [ ] Admin login grants access to admin routes
- [ ] Non-admin cannot access /admin routes

### Technical
- [ ] TypeScript throughout
- [ ] Server Components for SEO pages
- [ ] Prisma schema deploying to Neon
- [ ] Middleware protecting admin routes
- [ ] No console errors on load