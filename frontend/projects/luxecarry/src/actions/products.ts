"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createProduct(formData: {
  name: string;
  slug: string;
  description: string;
  price: number;
  images: string[];
  categoryId: string;
  inventory: number;
  featured?: boolean;
}) {
  const product = await prisma.product.create({
    data: {
      name: formData.name,
      slug: formData.slug,
      description: formData.description,
      price: formData.price,
      images: formData.images,
      categoryId: formData.categoryId,
      inventory: formData.inventory,
      featured: formData.featured || false,
    },
  });

  revalidatePath("/admin/products");
  revalidatePath("/shop");
  return product;
}

export async function updateProduct(
  id: string,
  formData: {
    name: string;
    slug: string;
    description: string;
    price: number;
    images: string[];
    categoryId: string;
    inventory: number;
    featured?: boolean;
  }
) {
  const product = await prisma.product.update({
    where: { id },
    data: {
      name: formData.name,
      slug: formData.slug,
      description: formData.description,
      price: formData.price,
      images: formData.images,
      categoryId: formData.categoryId,
      inventory: formData.inventory,
      featured: formData.featured || false,
    },
  });

  revalidatePath("/admin/products");
  revalidatePath("/shop");
  return product;
}

export async function deleteProduct(id: string) {
  await prisma.product.delete({
    where: { id },
  });

  revalidatePath("/admin/products");
  revalidatePath("/shop");
}

export async function getProducts() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      category: true,
    },
  });

  return products;
}

export async function getProductBySlug(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
    },
  });

  return product;
}