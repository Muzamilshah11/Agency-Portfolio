import { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "./product-detail-client";
import { getProductBySlug, getProducts, getCategories } from "@/lib/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found | LuxeCarry" };
  }

  return {
    title: `${product.name} | LuxeCarry`,
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 160),
      images: product.images,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const allProducts = await getProducts();
  const categories = await getCategories();
  const category = categories.find((c) => c.id === product.categoryId);
  const relatedProducts = allProducts
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-offwhite pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProductDetailClient 
          product={product} 
          relatedProducts={relatedProducts} 
          category={category} 
        />
      </div>
    </div>
  );
}