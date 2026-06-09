"use server";

import { revalidatePath } from "next/cache";

const MOCK_ORDERS = [
  { id: "ord-1", trackingId: "TRK-001", status: "PROCESSING", total: 895, shippingAddress: { firstName: "John", lastName: "Smith" }, createdAt: new Date(), items: [] },
  { id: "ord-2", trackingId: "TRK-002", status: "SHIPPED", total: 245, shippingAddress: { firstName: "Sarah", lastName: "Johnson" }, createdAt: new Date(), items: [] },
  { id: "ord-3", trackingId: "TRK-003", status: "PENDING", total: 1250, shippingAddress: { firstName: "Michael", lastName: "Brown" }, createdAt: new Date(), items: [] },
  { id: "ord-4", trackingId: "TRK-004", status: "DELIVERED", total: 675, shippingAddress: { firstName: "Emily", lastName: "Davis" }, createdAt: new Date(), items: [] },
];

export async function createOrder(formData: {
  userId: string;
  items: Array<{ productId: string; quantity: number; price: number }>;
  total: number;
  shippingAddress: {
    firstName: string;
    lastName: string;
    address1: string;
    address2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    phone?: string;
  };
}) {
  revalidatePath("/admin/orders");
  return { id: "new-order" };
}

export async function updateOrderStatus(id: string, status: string) {
  revalidatePath("/admin/orders");
  revalidatePath("/order");
  return { id, status };
}

export async function getOrderByTracking(trackingId: string) {
  return MOCK_ORDERS.find(o => o.trackingId === trackingId) || null;
}

export async function getOrders() {
  return MOCK_ORDERS;
}