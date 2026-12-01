"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="rounded-lg border border-white px-3 py-1 hover:bg-white hover:text-slate-900"
    >
      Logga ut
    </button>
  );
}
