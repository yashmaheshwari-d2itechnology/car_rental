import { NextResponse } from "next/server"

export async function POST(req) {
  try {
    const response = NextResponse.json({ success: true, message: "Logged out" })

    // clear auth cookie
    response.cookies.set("token", "", { maxAge: 0, path: "/" })

    return response
  } catch (err) {
    console.error(err)
    return NextResponse.json({ success: false, message: err.message }, { status: 500 })
  }
}
