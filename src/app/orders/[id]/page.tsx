import { notFound, redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const statusFlow = ["PENDING", "CONFIRMED", "DISPATCHED", "DELIVERED", "CANCELLED"] as const;

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();

  if (!session?.user?.id) {
    redirect(`/login?next=/orders/${id}`);
  }

  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      user: { select: { name: true, email: true } },
      items: { include: { product: { select: { name: true } } } },
    },
  });

  if (!order || order.userId !== session.user.id) {
    notFound();
  }

  const currentIndex = statusFlow.indexOf(order.status as (typeof statusFlow)[number]);
  const subtotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-bold">Order #{order.id.slice(0, 8)}</h1>
      <p className="mt-2 text-sm text-slate-600">Placed on {order.createdAt.toLocaleString()}</p>

      <section className="mt-6 rounded-xl border bg-white p-4">
        <h2 className="text-lg font-semibold">Status Timeline</h2>
        <div className="mt-3 space-y-2">
          {statusFlow.map((status, index) => {
            const active = order.status === "CANCELLED" ? status === "CANCELLED" : index <= currentIndex;
            return (
              <div key={status} className="flex items-center gap-2 text-sm">
                <span className={`h-2.5 w-2.5 rounded-full ${active ? "bg-green-600" : "bg-zinc-300"}`} />
                <span className={active ? "font-semibold" : "text-zinc-500"}>{status}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-6 rounded-xl border bg-white p-4">
        <h2 className="text-lg font-semibold">Order Items</h2>
        <div className="mt-3 space-y-2">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between">
              <p>
                {item.product.name} x {item.quantity}
              </p>
              <p>PKR {(item.price * item.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 border-t pt-3 text-sm">
          <p>Subtotal: PKR {subtotal.toFixed(2)}</p>
          <p className="font-semibold">Total: PKR {order.total.toFixed(2)}</p>
        </div>
      </section>

      <section className="mt-6 rounded-xl border bg-white p-4 text-sm">
        <h2 className="text-lg font-semibold">Delivery & Payment</h2>
        <p className="mt-2">Payment Method: {order.paymentMethod}</p>
        <p>Address: {order.address}, {order.city}</p>
        <p>Phone: {order.phone}</p>
        <p>Customer: {order.user.name || "Customer"} ({order.user.email})</p>
      </section>
    </main>
  );
}
