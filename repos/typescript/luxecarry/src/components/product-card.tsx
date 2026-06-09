"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Product } from "@/types";
import { formatPrice, cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const currentPrice = product.salePrice ?? product.price;
  const isOnSale = product.salePrice && product.salePrice < product.price;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Link href={`/product/${product.slug}`} className="group block">
        <div className="relative aspect-[4/5] bg-taupe overflow-hidden rounded-sm">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-taupe-dark">
              No Image
            </div>
          )}

          {product.featured && (
            <Badge variant="gold" className="absolute top-3 left-3">
              Featured
            </Badge>
          )}

{isOnSale && (
              <Badge variant="default" className="absolute top-3 right-3">
                Sale
              </Badge>
            )}

          <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full transition-transform duration-300 group-hover:translate-y-0 bg-gradient-to-t from-black/60 to-transparent">
            <Button size="sm" className="w-full">
              Quick View
            </Button>
          </div>
        </div>

        <div className="mt-4 space-y-1">
          <h3 className="font-display text-base font-medium text-charcoal group-hover:text-maroon transition-colors line-clamp-1">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "font-semibold",
                isOnSale ? "text-maroon" : "text-charcoal"
              )}
            >
              {formatPrice(currentPrice)}
            </span>
            {isOnSale && (
              <span className="text-sm text-slate line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}