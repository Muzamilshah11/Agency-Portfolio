"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Package, Truck, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";

const ORDER_STEPS = [
  { status: "PENDING", label: "Order Placed", icon: Package },
  { status: "PROCESSING", label: "Processing", icon: Package },
  { status: "SHIPPED", label: "Shipped", icon: Truck },
  { status: "DELIVERED", label: "Delivered", icon: CheckCircle },
];

export default function OrderTrackingPage() {
  const [trackingId, setTrackingId] = useState("");
  const [order, setOrder] = useState<{id: string; trackingId: string; status: string; total: number; items: {id: string; product: {name: string}; quantity: number; price: number}[]} | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setOrder(null);
    setLoading(true);

    try {
      const res = await fetch(`/api/orders/${trackingId}`);
      const data = await res.json();

      if (res.ok) {
        setOrder(data);
      } else {
        setError(data.error || "Order not found");
      }
    } catch {
      setError("Failed to fetch order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getStepIndex = (status: string) => {
    return ORDER_STEPS.findIndex((step) => step.status === status);
  };

  return (
    <div className="min-h-screen bg-offwhite pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl font-semibold text-charcoal mb-4">
            Track Your Order
          </h1>
          <p className="text-slate">
            Enter your tracking ID to check your order status
          </p>
        </div>

        <form onSubmit={handleSearch} className="flex gap-4 mb-8">
          <Input
            type="text"
            placeholder="Enter tracking ID (e.g., abc-123)"
            value={trackingId}
            onChange={(e) => setTrackingId(e.target.value)}
            className="flex-1"
            required
          />
          <Button type="submit" disabled={loading}>
            <Search className="h-4 w-4 mr-2" />
            {loading ? "Searching..." : "Track"}
          </Button>
        </form>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-sm mb-6 flex items-center gap-3"
          >
            <XCircle className="h-5 w-5 flex-shrink-0" />
            {error}
          </motion.div>
        )}

        {order && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-slate">Order Number</p>
                    <p className="font-display text-xl font-semibold text-charcoal">
                      {order.trackingId}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate">Total</p>
                    <p className="font-display text-xl font-semibold text-maroon">
                      {formatPrice(Number(order.total))}
                    </p>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute top-6 left-0 right-0 h-1 bg-taupe">
                    <div
                      className="h-full bg-gold transition-all duration-500"
                      style={{
                        width: `${(getStepIndex(order.status) / (ORDER_STEPS.length - 1)) * 100}%`,
                      }}
                    />
                  </div>

                  <div className="relative flex justify-between">
                    {ORDER_STEPS.map((step, index) => {
                      const isCompleted = index <= getStepIndex(order.status);
                      const isCurrent = index === getStepIndex(order.status);

                      return (
                        <div key={step.status} className="flex flex-col items-center">
                          <div
                            className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                              isCompleted
                                ? "bg-gold text-white"
                                : "bg-taupe text-slate"
                            }`}
                          >
                            <step.icon className="h-5 w-5" />
                          </div>
                          <p
                            className={`mt-2 text-sm ${
                              isCurrent ? "font-medium text-charcoal" : "text-slate"
                            }`}
                          >
                            {step.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-display text-lg font-semibold text-charcoal mb-4">
                  Order Items
                </h3>
                <div className="space-y-3">
                  {order.items.map((item: {id: string; product: {name: string}; quantity: number; price: number}) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between py-3 border-b border-taupe last:border-0"
                    >
                      <div>
                        <p className="font-medium text-charcoal">
                          {item.product.name}
                        </p>
                        <p className="text-sm text-slate">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-medium text-charcoal">
                        {formatPrice(Number(item.price) * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}