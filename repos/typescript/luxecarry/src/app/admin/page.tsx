import { Package, ShoppingCart, DollarSign, TrendingUp } from "lucide-react";
import { getProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const products = await getProducts();

  const stats = [
    {
      label: "Total Products",
      value: products.length,
      icon: Package,
      color: "text-maroon",
    },
    {
      label: "Total Orders",
      value: "24",
      icon: ShoppingCart,
      color: "text-navy",
    },
    {
      label: "Revenue",
      value: "$12,450",
      icon: DollarSign,
      color: "text-olive",
    },
    {
      label: "Growth",
      value: "+12%",
      icon: TrendingUp,
      color: "text-gold",
    },
  ];

  const recentOrders = [
    { id: "ORD-001", customer: "John Smith", total: "$245.00", status: "Processing" },
    { id: "ORD-002", customer: "Sarah Johnson", total: "$895.00", status: "Shipped" },
    { id: "ORD-003", customer: "Michael Brown", total: "$125.00", status: "Pending" },
    { id: "ORD-004", customer: "Emily Davis", total: "$675.00", status: "Delivered" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-charcoal">Dashboard</h1>
        <p className="text-slate mt-1">Welcome back! Here&apos;s an overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-surface p-6 rounded-sm border border-taupe"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate text-sm">{stat.label}</p>
                <p className="font-display text-2xl font-semibold text-charcoal mt-1">
                  {stat.value}
                </p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface p-6 rounded-sm border border-taupe">
          <h2 className="font-display text-xl font-semibold text-charcoal mb-4">
            Recent Orders
          </h2>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between py-3 border-b border-taupe last:border-0"
              >
                <div>
                  <p className="font-medium text-charcoal">{order.id}</p>
                  <p className="text-sm text-slate">{order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-charcoal">{order.total}</p>
                  <p className="text-sm text-slate">{order.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface p-6 rounded-sm border border-taupe">
          <h2 className="font-display text-xl font-semibold text-charcoal mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <a
              href="/admin/products/new"
              className="block p-4 bg-maroon text-white text-center rounded-sm hover:bg-maroon-rich transition-colors"
            >
              Add New Product
            </a>
            <a
              href="/admin/orders"
              className="block p-4 bg-surface border border-taupe text-charcoal text-center rounded-sm hover:border-maroon transition-colors"
            >
              View All Orders
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}