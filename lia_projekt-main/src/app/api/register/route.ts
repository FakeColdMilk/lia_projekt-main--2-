import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import db from "@/lib/db";

function fail(error: string, status = 400) {
  return NextResponse.json({ error }, { status });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim().toLowerCase();
  const password = String(body?.password ?? "");

  if (!name) return fail("Ange ditt namn.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Ange en giltig e-postadress.");
  if (password.length < 8) return fail("Lösenordet måste vara minst 8 tecken.");

  if (db.prepare("SELECT id FROM users WHERE email = ?").get(email)) {
    return fail("Det finns redan ett konto med den e-postadressen.", 409);
  }

  // Lösenordet sparas aldrig i klartext, bara som en bcrypt-hash
  const hash = await bcrypt.hash(password, 10);
  db.prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)").run(name, email, hash);

  return NextResponse.json({ ok: true }, { status: 201 });
}
