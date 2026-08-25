"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onSignup = async () => {
    setLoading(true);
    setError("");
    const response = await fetch("/api/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
      headers: { "Content-Type": "application/json" },
    });
    setLoading(false);

    if (response.ok) {
      router.push("/login");
      return;
    }

    const data = (await response.json()) as { error?: string };
    setError(data.error || "Signup failed");
  };

  return (
    <main className="mx-auto max-w-md px-6 py-10">
      <h1 className="text-3xl font-bold">Create Account</h1>
      <div className="mt-6 space-y-3">
        <input className="w-full rounded border p-3" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="w-full rounded border p-3" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input
          className="w-full rounded border p-3"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        <button onClick={onSignup} disabled={loading} className="w-full rounded-xl bg-green-700 py-2 text-white disabled:opacity-70">
          {loading ? "Creating..." : "Sign Up"}
        </button>
      </div>
    </main>
  );
}
