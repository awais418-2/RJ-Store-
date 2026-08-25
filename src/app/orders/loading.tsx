export default function OrdersLoading() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-3xl font-bold">Order History</h1>
      <div className="mt-6 space-y-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="animate-pulse rounded-xl border bg-white p-4">
            <div className="h-5 w-1/3 rounded bg-zinc-200" />
            <div className="mt-2 h-4 w-1/4 rounded bg-zinc-100" />
            <div className="mt-2 h-4 w-1/5 rounded bg-zinc-100" />
          </div>
        ))}
      </div>
    </main>
  );
}
