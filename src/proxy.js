import { NextResponse } from "next/server"
import { verifyToken } from "./utils/jwt"

export function proxy(request){

  const token = request.cookies.get("token")?.value

  if(!token){
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  const decoded = verifyToken(token)

  if(!decoded){
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  const role = decoded.role
  const path = request.nextUrl.pathname

  // CUSTOMER PROTECTION
  if(path.startsWith("/customer") && role !== "customer"){
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  // VENDOR PROTECTION
  if(path.startsWith("/vendor") && role !== "vendor"){
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/customer:path*",
    "/vendor:path*"
  ]
}