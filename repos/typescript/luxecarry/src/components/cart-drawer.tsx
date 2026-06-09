"use client";

import { Fragment } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { Button } from "@/components/ui/button";
import { formatPrice, cn } from "@/lib/utils";

export function CartDrawer() {
  const pathname = usePathname();
  const { items, isOpen, setCartOpen, updateQuantity, removeItem, getTotal } =
    useCartStore();
  const total = getTotal();

  if (pathname?.startsWith("/admin")) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <Fragment>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-surface z-50 shadow-xl flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-taupe">
              <h2 className="font-display text-xl font-semibold text-charcoal">
                Shopping Cart
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <p className="text-slate mb-4">Your cart is empty</p>
                  <Button onClick={() => setCartOpen(false)} asChild>
                    <Link href="/shop">Continue Shopping</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 p-4 border border-taupe rounded-sm"
                    >
                      <div className="relative w-20 h-24 bg-taupe flex-shrink-0">
                        {item.product.images[0] && (
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-display text-sm font-medium text-charcoal truncate">
                          {item.product.name}
                        </h3>
                        <p className="text-maroon font-semibold mt-1">
                          {formatPrice(
                            item.product.salePrice ?? item.product.price
                          )}
                        </p>

                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-taupe rounded-sm">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.quantity - 1
                                )
                              }
                              className="p-1 hover:bg-taupe transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 text-sm">{item.quantity}</span>
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.quantity + 1
                                )
                              }
                              className="p-1 hover:bg-taupe transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeItem(item.productId)}
                            className="text-slate hover:text-maroon transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-taupe bg-surface">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-slate">Subtotal</span>
                  <span className="font-display text-xl font-semibold text-charcoal">
                    {formatPrice(total)}
                  </span>
                </div>
                <p className="text-xs text-slate mb-4">
                  Shipping and taxes calculated at checkout
                </p>
                <Button asChild className="w-full">
                  <Link href="/checkout" onClick={() => setCartOpen(false)}>
                    Proceed to Checkout
                  </Link>
                </Button>
              </div>
            )}
          </motion.div>
        </Fragment>
      )}
    </AnimatePresence>
  );
}