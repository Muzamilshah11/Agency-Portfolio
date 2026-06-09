import { Metadata } from "next";
import prisma from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Customers | Admin | LuxeCarry",
};

export const dynamic = "force-dynamic";

export default async function AdminCustomersPage() {
  const customers = await prisma.user.findMany({
    where: { role: "CUSTOMER" },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
      _count: {
        select: { orders: true }
      }
    }
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-semibold text-charcoal">Customers</h1>
          <p className="text-slate mt-1">View and manage your registered customers</p>
        </div>
      </div>

      <div className="bg-surface rounded-sm border border-taupe overflow-hidden">
        <table className="w-full">
          <thead className="bg-taupe/30">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Name</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Email</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Registered</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Total Orders</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-taupe">
            {customers.map((customer) => (
              <tr key={customer.id} className="hover:bg-taupe/10">
                <td className="px-6 py-4 font-medium text-charcoal">{customer.name || "N/A"}</td>
                <td className="px-6 py-4 text-slate">{customer.email}</td>
                <td className="px-6 py-4 text-slate">{new Date(customer.createdAt).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-slate">{customer._count.orders}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {customers.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-slate">No customers found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
