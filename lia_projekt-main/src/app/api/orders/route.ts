import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import db from "@/lib/db";
import { cleanText, getProduct } from "@/lib/woocommerce";

function fail(error: string, status = 400) {
  return NextResponse.json({ error }, { status });
}

export async function POST(request: Request) {
  // Vem som beställer läses från inloggningen på servern, inte från formuläret
  const session = await getServerSession(authOptions);
  const user = db
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(session?.user?.email ?? "") as { id: number } | undefined;
  if (!user) return fail("Du måste vara inloggad.", 401);

  const body = await request.json().catch(() => null);
  const amount = Number(body?.amount);
  const paymentMethod = String(body?.paymentMethod ?? "");

  if (!Number.isInteger(amount) || amount < 1 || amount > 99) {
    return fail("Antalet måste vara mellan 1 och 99.");
  }
  if (!["Kreditkort", "PayPal"].includes(paymentMethod)) {
    return fail("Välj en betalningsmetod.");
  }

  // Kontrollerar att produkten finns i butiken
  const product = await getProduct(String(body?.productId));
  if (!product) return fail("Produkten hittades inte.", 404);
  if (product.stock_status === "outofstock") return fail("Produkten är slut i lager.");

  db.prepare(
    "INSERT INTO orders (userid, product, amount, payment_method) VALUES (?, ?, ?, ?)",
  ).run(user.id, cleanText(product.name), amount, paymentMethod);

  return NextResponse.json({ ok: true }, { status: 201 });
}
