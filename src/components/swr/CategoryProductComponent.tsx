import { Link } from "lucide-react"


export
interface CategoryInf{
    slug: string,
    name: string,
    url:string
}
export default function CategoryProduct(
    {slug, name, url}: CategoryInf
){
    return(
        <section className="container border p-4">
<h1>Category slug {slug}</h1>
<h2>Category name {name}</h2>
<Link href={url}> {url}
</Link>
        </section>
    )
}