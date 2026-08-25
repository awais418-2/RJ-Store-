"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/store/cart";

export default function CheckoutClient() {
  const { items, clear } = useCart();
  const router = useRouter();

  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Lahore");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const placeOrder = async () => {
    setError("");
    setLoading(true);

    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        address,
        city,
        phone,
        paymentMethod: "COD",
        items: items.map((item) => ({ id: item.id, qty: item.qty })),
      }),
    });

    const data = (await response.json()) as { error?: string; orderId?: string };
    setLoading(false);

    if (!response.ok || !data.orderId) {
      setError(data.error || "Order failed");
      return;
    }

    clear();
    router.push(`/orders/success?orderId=${data.orderId}`);
  };

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold">Checkout</h1>

      <div className="mt-6 space-y-3">
        <input
          className="w-full rounded border p-3"
          placeholder="Address"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
        />
        <input
          className="w-full rounded border p-3"
          placeholder="City"
          value={city}
          onChange={(event) => setCity(event.target.value)}
        />
        <input
          className="w-full rounded border p-3"
          placeholder="Phone"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
        />
      </div>

      <p className="mt-4 text-lg font-semibold">Total: PKR {total.toFixed(2)}</p>
      {error ? <p className="mt-2 text-sm text-red-700">{error}</p> : null}
      <button
        onClick={placeOrder}
        disabled={loading || items.length === 0}
        className="mt-4 rounded-xl bg-green-700 px-5 py-2 text-white hover:bg-green-800 disabled:opacity-70"
      >
        {loading ? "Placing..." : "Place Order"}
      </button>
    </main>
  );
}
