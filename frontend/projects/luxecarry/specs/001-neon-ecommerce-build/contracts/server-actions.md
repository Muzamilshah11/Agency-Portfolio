# API Contracts

## Server Actions (Next.js)

### Products

```typescript
async function createProduct(formData: ProductFormData): Promise<Product>
async function updateProduct(id: string, formData: ProductFormData): Promise<Product>
async function deleteProduct(id: string): Promise<void>
async function getProducts(): Promise<Product[]>
async function getProductBySlug(slug: string): Promise<Product | null>
```

### Orders

```typescript
async function createOrder(formData: OrderFormData): Promise<Order>
async function updateOrderStatus(id: string, status: string): Promise<Order>
async function getOrders(): Promise<Order[]>
async function getOrderByTracking(trackingId: string): Promise<Order | null>
```

### Types

```typescript
interface ProductFormData {
  name: string;
  slug: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  inventory: number;
}

interface OrderFormData {
  customer: {
    name: string;
    email: string;
    address: string;
    phone?: string;
  };
  items: Array<{
    productId: string;
    quantity: number;
    price: number;
  }>;
}
```

## HTTP Endpoints

### GET /api/resend/order
POST endpoint for order confirmation emails.

### GET /api/resend/contact
POST endpoint for contact form emails.