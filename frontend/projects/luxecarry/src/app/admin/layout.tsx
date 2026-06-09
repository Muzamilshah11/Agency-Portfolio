import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { LayoutDashboard, Package, ShoppingCart, Users, LogOut } from "lucide-react";

const ADMIN_NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/customers", label: "Customers", icon: Users },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session || !session.user || session.user.role !== "ADMIN") {
    redirect("/auth/login");
  }

  return (
    <div className="min-h-screen bg-offwhite flex">
      <aside className="w-64 bg-navy text-white fixed h-full">
        <div className="p-6 border-b border-taupe/30">
          <Link href="/admin">
            <span className="font-display text-xl font-bold tracking-tight">
              LUXE<span className="text-gold">CARRY</span>
            </span>
          </Link>
          <p className="text-xs text-taupe mt-1">Admin Panel</p>
        </div>

        <nav className="p-4 space-y-1">
          {ADMIN_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 text-taupe hover:text-white hover:bg-white/10 rounded-sm transition-colors"
            >
              <item.icon className="h-5 w-5" />
              <span className="text-sm">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-taupe/30">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 text-taupe hover:text-white hover:bg-white/10 rounded-sm transition-colors"
          >
            <LogOut className="h-5 w-5" />
            <span className="text-sm">Back to Store</span>
          </Link>
        </div>
      </aside>

      <main className="flex-1 ml-64 p-8">{children}</main>
    </div>
  );
}