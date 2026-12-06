import ProductCardListComponent from "@/components/product/ProductCardList";
import { Sidebar1 } from "@/components/sidebar1";
import { ProductGridSkeleton } from "@/components/skeleton";
import { Suspense } from "react";


const getAllProducts = () => 
  fetch(`${process.env.DUMMY_API_URL}/products`)
  .then(data => data.json())
  .then(products => products.products)
  .catch(error => error)

export default function ProductPage(){
  const productList = getAllProducts();
  
  return (
    <Suspense fallback={<ProductGridSkeleton />}>
       <ProductCardListComponent product={productList}/>
      
    </Suspense> 
  )
}