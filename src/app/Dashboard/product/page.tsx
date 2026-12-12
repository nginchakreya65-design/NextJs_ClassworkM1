import ProductCardList from "@/components/product/ProductCardList";
import { ProductGridSkeleton } from "@/components/skeleton";
import type { ProductResponseType } from "@/lib/products/products-type";
import { Suspense } from "react";

async function getProducts(): Promise<ProductResponseType[]> {
  const response = await fetch(`${process.env.DUMMY_API_URL}/products`);
  if (!response.ok) {
    throw new Error(`Failed to load products (${response.status}).`);
  }

  const data: { products: ProductResponseType[] } = await response.json();
  return data.products;
}

export default function ProductPage() {
  const products = getProducts();

  return (
    <Suspense fallback={<ProductGridSkeleton />}>
      <ProductCardList product={products} />
    </Suspense>
  );
}
