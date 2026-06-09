import Link from "next/link";
import { Plus, Edit2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getProducts } from "@/lib/products";
import { deleteProduct } from "@/actions/products";
import { formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-semibold text-charcoal">Products</h1>
          <p className="text-slate mt-1">Manage your product inventory.</p>
        </div>
        <Button asChild>
          <Link href="/admin/products/new">
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Link>
        </Button>
      </div>

      <div className="bg-surface rounded-sm border border-taupe overflow-hidden">
        <table className="w-full">
          <thead className="bg-taupe/30">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Product</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Category</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Price</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Inventory</th>
              <th className="text-left px-6 py-4 text-sm font-medium text-charcoal">Status</th>
              <th className="text-right px-6 py-4 text-sm font-medium text-charcoal">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-taupe">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-taupe/10">
                <td className="px-6 py-4">
                  <p className="font-medium text-charcoal">{product.name}</p>
                  <p className="text-sm text-slate">{product.slug}</p>
                </td>
                <td className="px-6 py-4 text-slate">
                  {product.category?.name}
                </td>
                <td className="px-6 py-4">
                  <span className="font-medium text-charcoal">
                    {formatPrice(product.price)}
                  </span>
                  {product.salePrice && product.salePrice < product.price && (
                    <span className="text-sm text-slate ml-2 line-through">
                      {formatPrice(product.salePrice)}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-slate">{product.inventory}</td>
                <td className="px-6 py-4">
                  {product.featured ? (
                    <Badge variant="gold">Featured</Badge>
                  ) : (
                    <Badge variant="secondary">Active</Badge>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/admin/products/${product.id}/edit`}>
                      <Button variant="ghost" size="icon">
                        <Edit2 className="h-4 w-4" />
                      </Button>
                    </Link>
                    <form action={async () => {
                      "use server";
                      await deleteProduct(product.id);
                    }}>
                      <Button type="submit" variant="ghost" size="icon" className="text-red-500 hover:text-red-700 hover:bg-red-50">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {products.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-slate mb-4">No products yet.</p>
            <Button asChild>
              <Link href="/admin/products/new">Add Your First Product</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}