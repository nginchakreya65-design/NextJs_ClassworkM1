"use client";

import { use } from "react";
import Link from "next/link";
import type { ProductResponseType } from "@/lib/products/products-type";
import { ProductCardComponent } from "./productCardComponent";

export default function ProductCardList({
  product,
}: {
  product: Promise<ProductResponseType[]>;
}) {
  const products = use(product);

  return (
    <section className="container mx-auto grid grid-cols-1 gap-8 p-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map(({ id, title, images, description, price, category }) => (
        <Link
          key={id}
          href={{
            pathname: `/product/${id}`,
            query: { category },
          }}
          className="block transition-opacity hover:opacity-80"
        >
          <ProductCardComponent
            id={id}
            images={images}
            title={title}
            description={description}
            price={price}
          />
        </Link>
      ))}
    </section>
  );
}
