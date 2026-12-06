
import { cn } from "cn";




type ProductCategoryData = {
  category: string;
  description: string;
  thumbnail: string;
  title: string;
};

type ProductCategories1Props = {
  product: Promise<ProductCategoryData>;
  className?: string;
};

const ProductCategories1 = async ({
  product,
  className,
}: ProductCategories1Props) => {
  const { category, description, thumbnail, title } = await product;

  return (
    <section className={cn("py-32", className)}>
      <div className="container">
        <div className="grid grid-cols-1 overflow-hidden rounded-xl bg-muted max-md:grid-rows-[repeat(2,minmax(13.75rem,1fr))] md:min-h-91.5 md:grid-cols-2">
          <div className="flex h-full place-content-center place-items-center px-20 py-8">
            <div className="flex flex-col gap-3">
              <h1 className="animate-in text-center text-4xl leading-relaxed font-medium duration-600 ease-in slide-in-from-bottom-50 fade-in">
                {category}
              </h1>
              <p className="animate-in text-center text-lg leading-normal text-balance duration-600 ease-in slide-in-from-bottom-50 fade-in">
                {description}
              </p>
            </div>
          </div>
          <div className="relative h-full overflow-hidden">
            <img
              src={thumbnail}
              alt={title}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="absolute inset-0 size-full origin-center animate-in object-cover object-center duration-600 ease-in zoom-in-140"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export { ProductCategories1 };
