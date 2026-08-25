import { notFound, redirect } from "next/navigation";
import ProductForm from "@/components/admin/product-form";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") {
    redirect("/");
  }

  const { id } = await params;

  const [product, categories] = await Promise.all([
    prisma.product.findUnique({ where: { id } }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!product) notFound();

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold">Edit Product</h1>
      <div className="mt-6">
        <ProductForm
          categories={categories}
          endpoint={`/api/admin/products/${product.id}`}
          method="PATCH"
          submitLabel="Save Changes"
          initialValues={{
            name: product.name,
            slug: product.slug,
            description: product.description,
            price: product.price,
            imageUrl: product.imageUrl,
            stock: product.stock,
            categoryId: product.categoryId,
            isActive: product.isActive,
          }}
        />
      </div>
    </main>
  );
}
