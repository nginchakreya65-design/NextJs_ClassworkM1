import { ProductCategories1 } from "@/components/product/detail/product-categories1";
import { ProductDetailComponent } from "@/components/product/detail/ProductDetailComponent";
import { Sidebar1 } from "@/components/sidebar1";
import CategoryProductListComponent from "@/components/swr/CategoryProductListComponent";
import type { ProductResponseType } from "@/lib/products/products-type";
import { Suspense } from "react";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string[] }>;
}) {
  const { id } = await params;
  const productId = id[0];

  if (!productId) {
    throw new Error("A product ID is required.");
  }

  const productRequest = fetch(
    `${process.env.DUMMY_API_URL}/products/${productId}`,
  );
  const productsResponse = await fetch(
    `${process.env.DUMMY_API_URL}/products`,
  );

  if (!productsResponse.ok) {
    throw new Error(`Failed to load products (${productsResponse.status}).`);
  }

  const productData: { products: ProductResponseType[] } =
    await productsResponse.json();
  const product = productRequest.then((response) => {
    if (!response.ok) {
      throw new Error(`Failed to load product (${response.status}).`);
    }

    return response.json();
  });

  return (
    <Suspense fallback={<h1>Loading...</h1>}>
       {/* <Sidebar1 products={productData.products} currentProductId={productId}>  */}
        <ProductDetailComponent product={product} />
        <ProductCategories1 product={product} /> 
        <CategoryProductListComponent/>
     {/* </Sidebar1>  */}
    </Suspense>
  );
}
