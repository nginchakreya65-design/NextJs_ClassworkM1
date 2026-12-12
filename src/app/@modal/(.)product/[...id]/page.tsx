
import { ProductDetailComponent } from "@/components/product/detail/ProductDetailComponent";
import { ProductGridSkeleton } from "@/components/skeleton";
import {
  AlertDialog,
  AlertDialogContent,
} from "@/components/ui/alert-dialog";
import { Suspense } from "react";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string[] }>;
}) {
  const { id } = await params;
  const product = fetch(
    `${process.env.DUMMY_API_URL}/products/${id.join("/")}`,
  ).then((response) => {
    if (!response.ok) {
      throw new Error(`Failed to load product (${response.status}).`);
    }

    return response.json();
  });

  return (
    <Suspense fallback={<ProductGridSkeleton />}>
      <AlertDialog open>
        <AlertDialogContent className="max-h-[90vh] w-[calc(100vw-2rem)] !max-w-6xl overflow-y-auto p-0">
          <ProductDetailComponent product={product} />
        </AlertDialogContent>
      </AlertDialog>
    </Suspense>
  );
}