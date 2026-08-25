import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Orders",
  description: "Track your RJ Store orders.",
};

export default async function OrdersPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login?next=/orders");
  }

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-bold">Order History</h1>
      <div className="mt-6 space-y-3">
        {orders.length === 0 ? <p>No orders found yet.</p> : null}
        {orders.map((order) => (
          <Link
            href={`/orders/${order.id}`}
            key={order.id}
            className="block rounded-xl border bg-white p-4 hover:border-green-700"
          >
            <p className="font-semibold">Order #{order.id.slice(0, 8)}</p>
            <p className="text-sm text-slate-600">Status: {order.status}</p>
            <p className="text-sm text-slate-600">Items: {order.items.length}</p>
            <p className="mt-1 font-medium">PKR {order.total.toFixed(2)}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
