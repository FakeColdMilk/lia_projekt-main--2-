"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { FormEvent, useState } from "react";

export default function LoginPage() {
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);

    const result = await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirect: false,
    });

    if (result?.ok) {
      window.location.href = "/";
    } else {
      setError("Fel e-postadress eller lösenord.");
    }
  }

  return (
    <main className="flex min-h-screen items-start justify-center p-6">
      <form
        method="post"
        onSubmit={handleSubmit}
        className="flex w-full max-w-sm flex-col gap-4 rounded-xl bg-white p-8 text-slate-900 shadow"
      >
        <h1 className="text-2xl font-bold">Logga in</h1>
        {error && <p role="alert" className="rounded-lg bg-red-100 p-3 text-red-800">{error}</p>}
        <label className="flex flex-col gap-1">
          E-post
          <input name="email" type="email" required className="rounded-lg border border-gray-400 p-2" />
        </label>
        <label className="flex flex-col gap-1">
          Lösenord
          <input name="password" type="password" required className="rounded-lg border border-gray-400 p-2" />
        </label>
        <button className="rounded-lg bg-slate-900 p-2 font-semibold text-white hover:bg-slate-700">
          Logga in
        </button>
        <p>
          Inget konto? <Link href="/register" className="underline">Registrera dig</Link>
        </p>
      </form>
    </main>
  );
}
