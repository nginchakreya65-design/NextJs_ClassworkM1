
import { columns, Products } from "./columns"
import { DataTable } from "./data-table"

async function getData(): Promise<Products[]> {
  // Fetch data from your API here.
  const respone =await fetch(`${process.env.DUMMY_API_URL}/products`);
  const products = await respone.json();
  console.log(`====> product<3: `,products)
  return products.products;

}

export default async function DemoPage() {
  const data = await getData()

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  )
}