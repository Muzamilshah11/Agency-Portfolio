"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Minus, Plus, Heart, Share2, Truck, RotateCcw, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/product-card";
import { useCartStore } from "@/store/cart";
import type { Product, Category } from "@/types";
import { formatPrice, cn } from "@/lib/utils";

interface ProductDetailClientProps {
  product: NonNullable<Awaited<ReturnType<typeof import("@/lib/products").getProductBySlug>>>;
  relatedProducts: Awaited<ReturnType<typeof import("@/lib/products").getProducts>>;
  category?: Awaited<ReturnType<typeof import("@/lib/products").getCategories>>[0];
}

export function ProductDetailClient({
  product,
  relatedProducts,
  category,
}: ProductDetailClientProps) {
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const { addItem, setCartOpen } = useCartStore();

  const currentPrice = product.salePrice ?? product.price;
  const isOnSale = product.salePrice && product.salePrice < product.price;

  const handleAddToCart = () => {
    addItem(product, quantity);
    setCartOpen(true);
  };

  return (
    <>
      <nav className="text-sm text-slate mb-8">
        <Link href="/shop" className="hover:text-maroon">
          Shop
        </Link>
        <span className="mx-2">/</span>
        {category && (
          <>
            <Link href={`/shop/${category.slug}`} className="hover:text-maroon">
              {category.name}
            </Link>
            <span className="mx-2">/</span>
          </>
        )}
        <span className="text-charcoal">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-4">
          <div className="relative aspect-square bg-taupe rounded-sm overflow-hidden">
            {product.images[activeImage] ? (
              <Image
                src={product.images[activeImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="flex items-center justify-center h-full text-taupe-dark">
                No Image
              </div>
            )}
            {isOnSale && (
              <Badge variant="default" className="absolute top-4 left-4">
                Sale
              </Badge>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={cn(
                    "relative w-20 h-24 rounded-sm overflow-hidden border-2 transition-colors",
                    activeImage === index
                      ? "border-maroon"
                      : "border-taupe hover:border-taupe-dark"
                  )}
                >
                  <Image
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-gold text-sm font-medium uppercase tracking-wider mb-2">
              {category?.name}
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-semibold text-charcoal">
              {product.name}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <span
              className={cn(
                "font-display text-3xl font-bold",
                isOnSale ? "text-maroon" : "text-charcoal"
              )}
            >
              {formatPrice(currentPrice)}
            </span>
            {isOnSale && (
              <span className="text-xl text-slate line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          <p className="text-slate leading-relaxed">{product.description}</p>

          <div className="flex items-center gap-4 py-4 border-y border-taupe">
            <div className="flex items-center border border-taupe rounded-sm">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-taupe transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-taupe transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <Button onClick={handleAddToCart} size="lg" className="flex-1">
              Add to Cart
            </Button>

            <Button variant="outline" size="icon" aria-label="Add to wishlist">
              <Heart className="h-5 w-5" />
            </Button>
          </div>

          <div className="space-y-3 pt-4">
            <div className="flex items-center gap-3 text-sm">
              <Truck className="h-5 w-5 text-gold" />
              <span className="text-slate">Free shipping on orders over $200</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <RotateCcw className="h-5 w-5 text-gold" />
              <span className="text-slate">30-day returns</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Shield className="h-5 w-5 text-gold" />
              <span className="text-slate">2-year warranty included</span>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-4">
            <Share2 className="h-4 w-4 text-slate" />
            <button className="text-sm text-slate hover:text-maroon transition-colors">
              Share
            </button>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="font-display text-2xl font-semibold text-charcoal mb-8">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}