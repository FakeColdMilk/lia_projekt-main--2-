import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import db from "@/lib/db";

type Order = { id: number; product: string; amount: number; payment_method: string };

export default async function OrdersPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const orders = db
    .prepare(
      `SELECT orders.* FROM orders
       JOIN users ON users.id = orders.userid
       WHERE users.email = ?`,
    )
    .all(session.user?.email) as Order[];

  return (
    <main className="mx-auto min-h-screen max-w-3xl p-6">
      <h1 className="mb-6 text-3xl font-bold">Orderhistorik</h1>
      <div className="rounded-xl bg-white p-6 text-slate-900 shadow">
        {orders.length === 0 ? (
          <p>Du har inga ordrar ännu.</p>
        ) : (
          <ul className="divide-y">
            {orders.map((order) => (
              <li key={order.id} className="py-3">
                Order #{order.id}: {order.amount} × {order.product} ({order.payment_method})
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
