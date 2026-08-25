"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/store/cart";

export default function CartPage() {
  const { items, removeItem, updateQty } = useCart();
  const router = useRouter();
  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.qty, 0), [items]);

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-bold">Your Cart</h1>

      {items.length === 0 ? (
        <p className="mt-4">Cart is empty.</p>
      ) : (
        <div className="mt-6 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-xl border bg-white p-4">
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-slate-600">PKR {item.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  value={item.qty}
                  onChange={(event) => updateQty(item.id, Number(event.target.value))}
                  className="w-16 rounded border px-2 py-1"
                />
                <button onClick={() => removeItem(item.id)} className="rounded bg-red-600 px-3 py-1 text-white">
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="rounded-xl border bg-white p-4">
            <p className="text-xl font-bold">Total: PKR {total.toFixed(2)}</p>
            <button
              onClick={() => router.push("/checkout")}
              className="mt-3 rounded-xl bg-green-700 px-5 py-2 text-white hover:bg-green-800"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
