import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import OrderForm from "@/components/OrderForm";
import { authOptions } from "@/lib/auth";
import { cleanText, formatPrice, getProduct } from "@/lib/woocommerce";

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id);
  if (!product) notFound();
  const session = await getServerSession(authOptions);

  return (
    <main className="mx-auto min-h-screen max-w-5xl p-6">
      <Link href="/produkter" className="hover:underline">← Alla produkter</Link>
      <div className="mt-6 grid gap-8 rounded-xl bg-white p-6 text-slate-900 shadow md:grid-cols-2">
        <div className="relative aspect-square">
          {product.images[0] && (
            <Image
              src={product.images[0].src}
              alt={product.images[0].alt || cleanText(product.name)}
              fill
              unoptimized
              className="object-contain"
            />
          )}
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold">{cleanText(product.name)}</h1>
          <p className="text-2xl font-bold">{formatPrice(product)}</p>
          <p>{product.stock_status === "outofstock" ? "Slut i lager" : "I lager"}</p>
          <p className="whitespace-pre-line">
            {cleanText(product.description || product.short_description)}
          </p>
          {product.stock_status !== "outofstock" &&
            (session ? (
              <OrderForm productId={product.id} />
            ) : (
              <Link href="/login" className="font-semibold underline">
                Logga in för att beställa
              </Link>
            ))}
        </div>
      </div>
    </main>
  );
}
