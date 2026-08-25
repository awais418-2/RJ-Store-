import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { orderCreateSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Please login before checkout" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = orderCreateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid checkout payload" }, { status: 400 });
    }

    const { items, address, city, phone, paymentMethod } = parsed.data;
    const ids = items.map((i) => i.id);

    const order = await prisma.$transaction(async (tx) => {
      const products = await tx.product.findMany({
        where: { id: { in: ids }, isActive: true },
        select: { id: true, price: true, stock: true, name: true },
      });

      if (products.length !== ids.length) {
        throw new Error("One or more products are not available");
      }

      const byId = new Map(products.map((product) => [product.id, product]));

      for (const item of items) {
        const product = byId.get(item.id);

        if (!product || product.stock < item.qty) {
          throw new Error(`Insufficient stock for ${product?.name ?? "a product"}`);
        }
      }

      let total = 0;
      for (const item of items) {
        const product = byId.get(item.id)!;
        const updated = await tx.product.updateMany({
          where: { id: item.id, stock: { gte: item.qty } },
          data: { stock: { decrement: item.qty } },
        });

        if (updated.count !== 1) {
          throw new Error(`Stock changed for ${product.name}. Try checkout again.`);
        }

        total += product.price * item.qty;
      }

      return tx.order.create({
        data: {
          userId: session.user.id,
          address,
          city,
          phone,
          paymentMethod,
          total,
          status: "PENDING",
          items: {
            create: items.map((item) => {
              const product = byId.get(item.id)!;
              return {
                productId: item.id,
                quantity: item.qty,
                price: product.price,
              };
            }),
          },
        },
      });
    });

    return NextResponse.json({ ok: true, orderId: order.id });
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ error: "Unable to place order" }, { status: 500 });
  }
}
