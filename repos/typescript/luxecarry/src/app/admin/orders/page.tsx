import { Metadata } from "next";
import { updateOrderStatus } from "@/actions/orders";
import { getOrders } from "@/actions/orders";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Orders | Admin | LuxeCarry",
};

export const dynamic = "force-dynamic";

const STATUS_OPTIONS = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

export default async function AdminOrdersPage() {
  const orders = await getOrders();



  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-semibold text-charcoal">Orders</h1>
          <p className="text-slate mt-1">Manage and update order statuses</p>
        </div>
      </div>

      <div className="bg-surface rounded-sm border border-taupe overflow-hidden">
        <table className="w-full">
          <thead className="bg-taupe/30">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">
                Tracking ID
              </th>
              <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">
                Customer
              </th>
              <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Total</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">
                Status
              </th>
              <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">
                Date
              </th>
              <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-taupe">
            {orders.map((order: {id: string; trackingId: string; status: string; total: number; shippingAddress?: {firstName?: string; lastName?: string}; createdAt: Date}) => (
              <tr key={order.id} className="hover:bg-taupe/10">
                <td className="px-6 py-4">
                  <span className="font-mono text-sm">{order.trackingId}</span>
                </td>
                <td className="px-6 py-4 text-slate">
                  {order.shippingAddress?.firstName} {order.shippingAddress?.lastName}
                </td>
                <td className="px-6 py-4 font-medium text-charcoal">
                  {formatPrice(Number(order.total))}
                </td>
                <td className="px-6 py-4">
                  <Badge
                    variant={
                      order.status === "DELIVERED"
                        ? "default"
                        : order.status === "CANCELLED"
                        ? "secondary"
                        : "outline"
                    }
                  >
                    {order.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-slate">
                  {new Date(order.createdAt).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <form
                    action={async () => {
                      "use server";
                      const newStatus =
                        STATUS_OPTIONS[
                          (STATUS_OPTIONS.indexOf(order.status) + 1) %
                            STATUS_OPTIONS.length
                        ];
                      await updateOrderStatus(order.id, newStatus);
                    }}
                  >
                    <Button type="submit" size="sm" variant="outline">
                      Mark{" "}
                      {
                        STATUS_OPTIONS[
                          (STATUS_OPTIONS.indexOf(order.status) + 1) %
                            STATUS_OPTIONS.length
                        ]
                      }
                    </Button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {orders.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-slate">No orders yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}