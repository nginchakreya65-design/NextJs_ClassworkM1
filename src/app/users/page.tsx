
import ProductCardList from '@/components/product/ProductCardList'
import React from 'react'

export default function UserPage() {
  return <ProductCardList product={Promise.resolve([])} />
}
