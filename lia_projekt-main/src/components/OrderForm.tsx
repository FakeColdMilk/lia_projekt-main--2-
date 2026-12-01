"use client";

import { FormEvent, useState } from "react";

export default function OrderForm({ productId }: { productId: number }) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(event.currentTarget);

    const response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId,
        amount: Number(form.get("amount")),
        paymentMethod: form.get("paymentMethod"),
      }),
    }).catch(() => null);

    if (response?.ok) {
      window.location.href = "/orders";
      return;
    }
    const data = await response?.json().catch(() => null);
    setError(data?.error ?? "Beställningen misslyckades. Försök igen.");
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 border-t pt-4">
      {error && <p role="alert" className="rounded-lg bg-red-100 p-3 text-red-800">{error}</p>}
      <label className="flex flex-col gap-1">
        Antal
        <input
          name="amount"
          type="number"
          min={1}
          max={99}
          defaultValue={1}
          required
          className="rounded-lg border border-gray-400 p-2"
        />
      </label>
      <label className="flex flex-col gap-1">
        Betalningsmetod
        <select name="paymentMethod" className="rounded-lg border border-gray-400 bg-white p-2">
          <option>Kreditkort</option>
          <option>PayPal</option>
        </select>
      </label>
      <button
        disabled={loading}
        className="rounded-lg bg-slate-900 p-2 font-semibold text-white hover:bg-slate-700 disabled:opacity-50"
      >
        {loading ? "Beställer…" : "Beställ"}
      </button>
    </form>
  );
}
