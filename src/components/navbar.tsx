import Link from "next/link";
import { auth, signOut } from "@/lib/auth";

export default async function Navbar() {
  const session = await auth();

  async function logoutAction() {
    "use server";
    await signOut({ redirectTo: "/" });
  }

  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/" className="text-xl font-bold text-green-700">
          RJ STORE
        </Link>
        <div className="flex flex-wrap gap-4 text-sm font-medium">
          <Link href="/products">Products</Link>
          <Link href="/cart">Cart</Link>
          {session?.user ? <Link href="/orders">Orders</Link> : null}
          {session?.user?.role === "ADMIN" ? <Link href="/admin/products">Admin</Link> : null}
          <Link href="/contact">Contact</Link>
          {!session?.user ? (
            <>
              <Link href="/login">Login</Link>
              <Link href="/signup">Signup</Link>
            </>
          ) : (
            <form action={logoutAction}>
              <button className="cursor-pointer">Logout</button>
            </form>
          )}
        </div>
      </nav>
    </header>
  );
}
