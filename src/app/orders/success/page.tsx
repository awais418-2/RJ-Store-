import Link from "next/link";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

function getWhatsappLink(orderId: string, customerName: string, email: string, total: number, address: string) {
  const number = process.env.WHATSAPP_NUMBER;
  if (!number) return null;

  const message = encodeURIComponent(
    `Order Confirmation\nOrder ID: ${orderId}\nCustomer: ${customerName} (${email})\nTotal: PKR ${total.toFixed(2)}\nAddress: ${address}`
  );

  return `https://wa.me/${number}?text=${message}`;
}

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  const { orderId } = await searchParams;
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const order = orderId
    ? await prisma.order.findFirst({ where: { id: orderId, userId: session.user.id } })
    : null;

  const whatsappLink = order
    ? getWhatsappLink(
        order.id,
        session.user.name || "Customer",
        session.user.email || "",
        order.total,
        `${order.address}, ${order.city}`
      )
    : null;

  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-center">
      <h1 className="text-4xl font-bold text-green-700">Order Placed ✅</h1>
      <p className="mt-3">Thank you for shopping with RJ Store.</p>
      {order ? <p className="mt-2 text-sm text-slate-600">Order ID: {order.id}</p> : null}
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/orders" className="rounded bg-zinc-900 px-4 py-2 text-white">
          View Orders
        </Link>
        {whatsappLink ? (
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="rounded bg-green-700 px-4 py-2 text-white">
            Confirm on WhatsApp
          </a>
        ) : (
          <p className="text-sm text-amber-700">WhatsApp confirmation is unavailable right now.</p>
        )}
      </div>
    </main>
  );
}
