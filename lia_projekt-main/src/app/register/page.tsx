"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))),
    });

    if (response.ok) {
      router.push("/login");
    } else {
      const data = await response.json().catch(() => null);
      setError(data?.error ?? "Något gick fel. Försök igen.");
    }
  }

  return (
    <main className="flex min-h-screen items-start justify-center p-6">
      <form
        method="post"
        onSubmit={handleSubmit}
        className="flex w-full max-w-sm flex-col gap-4 rounded-xl bg-white p-8 text-slate-900 shadow"
      >
        <h1 className="text-2xl font-bold">Skapa konto</h1>
        {error && <p role="alert" className="rounded-lg bg-red-100 p-3 text-red-800">{error}</p>}
        <label className="flex flex-col gap-1">
          Namn
          <input name="name" required className="rounded-lg border border-gray-400 p-2" />
        </label>
        <label className="flex flex-col gap-1">
          E-post
          <input name="email" type="email" required className="rounded-lg border border-gray-400 p-2" />
        </label>
        <label className="flex flex-col gap-1">
          Lösenord (minst 8 tecken)
          <input name="password" type="password" minLength={8} required className="rounded-lg border border-gray-400 p-2" />
        </label>
        <button className="rounded-lg bg-slate-900 p-2 font-semibold text-white hover:bg-slate-700">
          Skapa konto
        </button>
        <p>
          Har du redan ett konto? <Link href="/login" className="underline">Logga in</Link>
        </p>
      </form>
    </main>
  );
}
