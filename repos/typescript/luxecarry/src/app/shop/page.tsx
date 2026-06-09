import { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { getProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop All | LuxeCarry",
  description:
    "Browse our complete collection of luxury handbags and premium wallets.",
};

export default async function ShopPage() {
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-offwhite pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="font-display text-4xl font-semibold text-charcoal mb-4">
            Shop All
          </h1>
          <p className="text-slate max-w-2xl">
            Explore our complete collection of meticulously crafted luxury
            handbags and premium wallets, each piece designed to elevate your
            style.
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
              No products available at the moment. Check back soon!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}