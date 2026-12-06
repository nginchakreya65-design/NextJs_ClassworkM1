

//next respone, next request

import { NextResponse } from "next/server";

//support with http method
export async function GET(){
const response = await fetch(`${process.env.DUMMY_API_URL}/products/categories`);

const responeData = await response.json(); //convert json to js object
return NextResponse.json(responeData);
}