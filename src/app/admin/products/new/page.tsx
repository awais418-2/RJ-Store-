import { redirect } from "next/navigation";
import ProductForm from "@/components/admin/product-form";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function NewProductPage() {
  const session = await auth();
  if (session?.user?.role !== "ADMIN") {
    redirect("/");
  }

  const categories = await prisma.category.findMany({ orderBy: { name: "asc" } });

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold">Create Product</h1>
      <div className="mt-6">
        <ProductForm categories={categories} endpoint="/api/admin/products" method="POST" submitLabel="Create Product" />
      </div>
    </main>
  );
}
