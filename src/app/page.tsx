import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home",
  description: "RJ Store online shopping for essentials in Iqbal Town.",
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <section className="bg-green-700 text-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h1 className="text-4xl font-bold">RJ STORE - Iqbal Town</h1>
          <p className="mt-3 text-lg">All essential items at one point.</p>
          <div className="mt-6 flex gap-3">
            <Link href="/products" className="rounded-xl bg-white px-5 py-2 font-semibold text-green-700">
              Shop Now
            </Link>
            <Link href="/contact" className="rounded-xl border border-white px-5 py-2 font-semibold">
              Contact
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-2xl font-bold">Why RJ Store?</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border p-4">Groceries and daily essentials</div>
          <div className="rounded-2xl border p-4">Household and personal care</div>
          <div className="rounded-2xl border p-4">Fast local delivery in Iqbal Town</div>
        </div>
      </section>
    </main>
  );
}
