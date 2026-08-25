export default function ProductsLoading() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-3xl font-bold">Products</h1>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="animate-pulse rounded-2xl border bg-white p-4">
            <div className="h-44 rounded-xl bg-zinc-200" />
            <div className="mt-3 h-5 w-2/3 rounded bg-zinc-200" />
            <div className="mt-2 h-4 w-full rounded bg-zinc-100" />
            <div className="mt-2 h-4 w-1/3 rounded bg-zinc-200" />
          </div>
        ))}
      </div>
    </main>
  );
}
