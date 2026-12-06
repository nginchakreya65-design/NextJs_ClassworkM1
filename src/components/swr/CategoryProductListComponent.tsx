'use client';

import useSWR from 'swr';
import CategoryProductComponent, { CategoryInf } from './CategoryProductComponent';

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res.json();
};

export default function CategoryProductListComponent() {


  const { data, error, isLoading } = useSWR(`/api/categories`, fetcher)

  if (error) return <div>Failed to Load...</div>;
  if (isLoading) return <div>Loading...</div>;

  return (
    <section className='container grid grid-cols-1 md:grid-col-2 lg:grid-cols-3 gap-5 p-4'>
      {
        data.map(({ slug, name, url }:CategoryInf) => (
          <CategoryProductComponent
            key={slug}
            slug={slug}
            name={name}
            url={url}
          />
        ))}
    </section>
  );
}