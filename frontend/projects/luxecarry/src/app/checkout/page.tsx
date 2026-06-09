"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCartStore();
  const total = getTotal();
  const [status, setStatus] = useState<"idle" | "processing" | "success">("idle");

  const [shipping, setShipping] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("processing");

    await new Promise((resolve) => setTimeout(resolve, 2000));

    setStatus("success");
    clearCart();
  };

  if (status === "success") {
    return (
      <div className="min-h-screen bg-offwhite pt-24 pb-16">
        <div className="max-w-lg mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-surface p-12 rounded-sm border border-taupe"
          >
            <h1 className="font-display text-3xl font-semibold text-charcoal mb-4">
              Thank You!
            </h1>
            <p className="text-slate mb-8">
              Your order has been placed successfully. We&apos;ll send you a confirmation
              email shortly.
            </p>
            <Button asChild>
              <Link href="/shop">Continue Shopping</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-offwhite pt-24 pb-16">
        <div className="max-w-lg mx-auto px-4 text-center">
          <h1 className="font-display text-3xl font-semibold text-charcoal mb-4">
            Your cart is empty
          </h1>
          <p className="text-slate mb-8">
            Add some items to your cart before checking out.
          </p>
          <Button asChild>
            <Link href="/shop">Shop Now</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-offwhite pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-semibold text-charcoal mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <form id="checkout-form" onSubmit={handleSubmit}>
              <div className="bg-surface p-6 rounded-sm border border-taupe mb-6">
                <h2 className="font-display text-xl font-semibold text-charcoal mb-4">
                  Shipping Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your Name</Label>
                    <Input
                      id="name"
                      value={shipping.name}
                      onChange={(e) =>
                        setShipping({ ...shipping, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone No</Label>
                    <Input
                      id="phone"
                      type="tel"
                      pattern="\d{11}"
                      title="Phone number must be exactly 11 digits"
                      value={shipping.phone}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        if (val.length <= 11) {
                          setShipping({ ...shipping, phone: val });
                        }
                      }}
                      required
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={shipping.email}
                      onChange={(e) =>
                        setShipping({ ...shipping, email: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={shipping.address}
                      onChange={(e) =>
                        setShipping({ ...shipping, address: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={shipping.city}
                      onChange={(e) =>
                        setShipping({ ...shipping, city: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>
              </div>
            </form>
          </div>

          <div>
            <div className="bg-surface p-6 rounded-sm border border-taupe sticky top-24">
              <h2 className="font-display text-xl font-semibold text-charcoal mb-4">
                Order Summary
              </h2>
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative w-16 h-20 bg-taupe flex-shrink-0">
                      {item.product.images[0] && (
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-charcoal text-sm">
                        {item.product.name}
                      </p>
                      <p className="text-slate text-sm">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="font-medium text-charcoal text-sm">
                      {formatPrice(
                        (item.product.salePrice ?? item.product.price) *
                          item.quantity
                      )}
                    </p>
                  </div>
                ))}
              </div>
              <div className="border-t border-taupe pt-4">
                <div className="flex justify-between text-lg font-semibold text-charcoal">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
              <Button
                type="submit"
                form="checkout-form"
                className="w-full mt-6"
                disabled={status === "processing"}
              >
                {status === "processing"
                  ? "Processing..."
                  : "Place Order"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}