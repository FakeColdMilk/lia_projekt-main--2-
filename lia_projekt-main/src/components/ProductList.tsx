import Image from "next/image";
import Link from "next/link";
import { Products } from "@/app/types";
import { cleanText, formatPrice } from "@/lib/woocommerce";

export default function ProductList({ products }: { products: Products[] }) {
  return (
    <ul className="grid w-full grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <li key={product.id}>
          <Link
            href={`/produkter/${product.id}`}
            className="flex h-full flex-col overflow-hidden rounded-xl bg-white text-slate-900 shadow transition hover:shadow-xl"
          >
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
            <div className="flex flex-1 flex-col justify-between gap-2 border-t p-4">
              <h2 className="font-semibold">{cleanText(product.name)}</h2>
              
              <p className="font-bold">{formatPrice(product)}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
