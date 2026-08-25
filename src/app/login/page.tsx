"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const next = searchParams.get("next") || "/";

  const onLogin = async () => {
    setLoading(true);
    setError("");
    const response = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setLoading(false);

    if (response?.ok) {
      router.push(next);
      router.refresh();
      return;
    }

    setError("Invalid credentials");
  };

  return (
    <main className="mx-auto max-w-md px-6 py-10">
      <h1 className="text-3xl font-bold">Login</h1>
      <div className="mt-6 space-y-3">
        <input className="w-full rounded border p-3" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input
          className="w-full rounded border p-3"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        <button onClick={onLogin} disabled={loading} className="w-full rounded-xl bg-green-700 py-2 text-white disabled:opacity-70">
          {loading ? "Please wait..." : "Login"}
        </button>
      </div>
    </main>
  );
}
