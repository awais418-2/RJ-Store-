import type { Metadata } from "next";
import Image from "next/image";
import AddToCart from "@/components/add-to-cart";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse active RJ Store products.",
};

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold">Products</h1>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div key={product.id} className="rounded-2xl border bg-white p-4">
            <Image
              src={product.imageUrl}
              alt={product.name}
              width={500}
              height={320}
              className="h-44 w-full rounded-xl object-cover"
            />
            <h3 className="mt-3 text-lg font-semibold">{product.name}</h3>
            <p className="text-sm text-slate-600">{product.description}</p>
            <p className="mt-2 font-bold">PKR {product.price.toFixed(2)}</p>
            <AddToCart id={product.id} name={product.name} price={product.price} imageUrl={product.imageUrl} />
          </div>
        ))}
      </div>
    </main>
  );
}
