import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { getProductsByCategory, getCategories } from "@/lib/products";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const categories = await getCategories();
  const currentCategory = categories.find((c) => c.slug === category);

  if (!currentCategory) {
    return { title: "Shop | LuxeCarry" };
  }

  return {
    title: `${currentCategory.name} | LuxeCarry`,
    description: `Browse our collection of premium ${currentCategory.name.toLowerCase()}.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const categories = await getCategories();
  const currentCategory = categories.find((c) => c.slug === category);

  if (!currentCategory) {
    notFound();
  }

  const products = await getProductsByCategory(category);

  return (
    <div className="min-h-screen bg-offwhite pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <nav className="text-sm text-slate mb-4">
            <Link href="/shop" className="hover:text-maroon">
              Shop
            </Link>
            <span className="mx-2">/</span>
            <span className="text-charcoal">{currentCategory.name}</span>
          </nav>
          <h1 className="font-display text-4xl font-semibold text-charcoal mb-4">
            {currentCategory.name}
          </h1>
          <p className="text-slate max-w-2xl">
            {currentCategory.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-16">
            <p className="text-slate text-lg">
              No {currentCategory.name.toLowerCase()} available at the moment.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}