
import { useBaseUiId } from '@base-ui/react/internals/useBaseUiId'
import React from 'react'

export default async function Userid(
{
   params
 }:{
params: Promise<{id:string}>
  }){
const {id}= await params;
  return (
   <h1>User id: {id}</h1>
  )
}
