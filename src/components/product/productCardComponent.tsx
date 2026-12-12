import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import type { ProductResponseType } from "@/lib/products/products-type";
import { PriceValue } from "./price";


const ProductCardComponent = ({
  images,
  title,
  description,
  price,
}: Pick<
  ProductResponseType,
  "id" | "images" | "title" | "description" | "price"
>) => {
  const PLACEHOLDER = "/assets/placeholder.png";
  const imageSrc =
    images && images.length > 0 && images[0] ? images[0] : PLACEHOLDER;

  return (
    <Card className="h-full overflow-hidden p-0">
      <CardHeader className="relative block p-0">
        <AspectRatio ratio={1.268115942} className="overflow-hidden">
          <Image
            src={imageSrc}
            alt={title}
            width={500}
            height={500}
            className="block size-full object-cover object-center"
          />
        </AspectRatio>
      </CardHeader>
      <CardContent className="flex h-full flex-col gap-4 pb-6">
        <CardTitle className="text-xl font-semibold">{title}</CardTitle>
        <CardDescription className="font-medium text-muted-foreground">
          {description}
        </CardDescription>
        <div className="mt-auto flex gap-4">
          <PriceValue
            price={price}
            variant="regular"
            className="ml-2 font-bold text-red-500"
          />
          <PriceValue price={price} variant="sale" />
        </div>
      </CardContent>
    </Card>
  );
};

export { ProductCardComponent };