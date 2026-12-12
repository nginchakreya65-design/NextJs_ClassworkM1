import SearchParamComponent from "@/components/optimization/SearchParamComponent";
import { ProductDetailComponent } from "@/components/product/detail/ProductDetailComponent";

import { Suspense } from "react";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: number[] }>;
}) {
  const { id } = await params;

  const getSingleProduct = fetch(`${process.env.DUMMY_API_URL}/products/${id}`)
    .then((data) => data.json())
    .then((product) => {
      console.log("Single data: ", product);
      return product;
    })
    .catch((error) => error);

  return (
    <Suspense fallback={<h1>Loading ... </h1>}>
      <ProductDetailComponent product={getSingleProduct} />

      {/* Get Category by currrent product */}
      <h1 className="text-2xl font-bold">Product Categories Recommandation</h1>
      <SearchParamComponent productId={id} />
    </Suspense>
  );
}
