"use client";

import { CircleCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { PRODUCT_DETAILS } from "./product-detail";
import { ProductImages } from "./ProductImage";
import { Reviews } from "./Review";
import { ProductForm } from "./ProductForm";
import { ProductInfo } from "./ProductInfo";
import { use } from "react";
import { PriceValue } from "../price";

interface ProductDetailResponse {
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  images: string[];
  reviews: [];
}

const ProductDetailComponent = ({
  product,
}: {
  product: Promise<ProductDetailResponse>;
}) => {
  const singleProduct = use(product);

  const {
    title,
    description,
    category,
    price,
    discountPercentage,
    rating,
    images,
    reviews,
  } = singleProduct;
  const salePrice = price * (1 - discountPercentage / 100);

  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="min-w-0">
            <ProductImages images={images} src={[]} />
          </div>
          <div className="min-w-0 space-y-7">
            <div className="space-y-5">
              <div className="space-y-3">
                <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  {title}
                </h1>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <Reviews rate={rating} totalReviewers={reviews.length} />
                  <Badge variant="secondary" className="gap-1.5">
                    <CircleCheck />
                    In Stock
                  </Badge>
                </div>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-3 border-y py-4">
                {discountPercentage > 0 && (
                  <>
                    <PriceValue
                      price={salePrice}
                      variant="sale"
                      className="text-2xl font-semibold text-red-600"
                    />
                    <PriceValue
                      price={price}
                      variant="regular"
                      className="text-base text-muted-foreground line-through"
                    />
                  </>
                )}
                {discountPercentage <= 0 && (
                  <PriceValue
                    price={price}
                    className="text-2xl font-semibold"
                  />
                )}
              </div>

              <p className="text-base leading-7 text-muted-foreground">
                {description}
              </p>
              <p className="text-sm text-muted-foreground">
                Category:{" "}
                <span className="font-medium text-foreground">{category}</span>
              </p>
            </div>

            <Button size="lg" className="h-12 w-full rounded-xl text-base">
              Buy Now
            </Button>

            <ProductForm
              hinges={PRODUCT_DETAILS.hinges}
              selected={{
                size: PRODUCT_DETAILS.size,
                color: PRODUCT_DETAILS.color,
                quantity: 1,
              }}
            />
            <ProductInfo
              info={[
                {
                  label: "Material",
                  value: "100% Premium Denim",
                },
                {
                  label: "Style",
                  value: "Puffer Jacket",
                },
                {
                  label: "Season",
                  value: "All Season",
                },
                {
                  label: "Care",
                  value: "Machine Washable",
                },
                {
                  label: "Origin",
                  value: "Made in Italy",
                },
                {
                  label: "Fit",
                  value: "Regular Fit",
                },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export { ProductDetailComponent };