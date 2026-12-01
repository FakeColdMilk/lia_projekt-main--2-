import ProductList from "@/components/ProductList";
import { getProducts } from "@/lib/woocommerce";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col items-center gap-8 p-6">
      <h1 className="text-4xl font-bold">Alla produkter</h1>
      <ProductList products={products} />
    </main>
  );
}
