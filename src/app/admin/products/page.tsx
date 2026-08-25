import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

type SearchParams = Promise<{ q?: string; categoryId?: string; isActive?: string }>;

export default async function AdminProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") {
    redirect("/");
  }

  const params = await searchParams;
  const q = params.q ?? "";
  const categoryId = params.categoryId ?? "";
  const isActive = params.isActive ?? "";

  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where: {
        ...(q
          ? {
              OR: [
                { name: { contains: q } },
                { slug: { contains: q } },
              ],
            }
          : {}),
        ...(categoryId ? { categoryId } : {}),
        ...(isActive === "true" ? { isActive: true } : {}),
        ...(isActive === "false" ? { isActive: false } : {}),
      },
      include: { category: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Admin Products</h1>
        <Link href="/admin/products/new" className="rounded bg-green-700 px-4 py-2 text-white">
          Add Product
        </Link>
      </div>

      <form className="mt-6 grid gap-3 rounded-xl border bg-white p-4 md:grid-cols-4">
        <input name="q" defaultValue={q} className="rounded border p-2" placeholder="Search name or slug" />
        <select name="categoryId" defaultValue={categoryId} className="rounded border p-2">
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <select name="isActive" defaultValue={isActive} className="rounded border p-2">
          <option value="">All status</option>
          <option value="true">Active</option>
          <option value="false">Inactive</option>
        </select>
        <button className="rounded bg-zinc-900 px-3 py-2 text-white">Apply Filters</button>
      </form>

      <div className="mt-6 overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-sm">
          <thead className="bg-zinc-100 text-left">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-t">
                <td className="p-3">{product.name}</td>
                <td className="p-3">{product.category.name}</td>
                <td className="p-3">PKR {product.price.toFixed(2)}</td>
                <td className="p-3">{product.stock}</td>
                <td className="p-3">{product.isActive ? "Active" : "Inactive"}</td>
                <td className="p-3">
                  <Link href={`/admin/products/${product.id}/edit`} className="text-green-700 hover:underline">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {products.length === 0 ? (
              <tr>
                <td className="p-3 text-zinc-500" colSpan={6}>
                  No products found.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </main>
  );
}
