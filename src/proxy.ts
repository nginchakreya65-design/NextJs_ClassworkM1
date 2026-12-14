

import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
    const cookieName = request.cookies.get('');
    console.log(`=====> cookie Value:`,cookieName?.value)

    console.log(`====>Welcome to proxy======`)

    if(!cookieName?.value && request.nextUrl.pathname.startsWith('/dashboard')){
  return NextResponse.redirect(new URL('/home', request.url))
    
}
return NextResponse.next();
}
// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: '/contact/:path*', //protected route the route that have been put cannot acess
}