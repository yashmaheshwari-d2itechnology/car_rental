import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { COLLECTION_NAME } from "@/utils/constants"
import { verifyToken } from "@/utils/jwt"

export async function GET(req) {
  try {
    await connectDB()

    // Get token from httpOnly cookie
    const token = req.cookies.get("token")?.value

    if (!token) {
      return NextResponse.json({ success: false, message: "No token found" }, { status: 401 })
    }

    const decoded = verifyToken(token)

    if (!decoded || !decoded.userId) {
      return NextResponse.json({ success: false, message: "Invalid token" }, { status: 401 })
    }

    const user = await COLLECTION_NAME.USER.findById(decoded.userId).select("-__v")

    if (!user) {
      return NextResponse.json({ success: false, message: "User not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      user: {
        ...user.toObject(),
        userId: decoded.userId,
        role: decoded.role,
      },
    })

  } catch (error) {
    console.error("Auth check error:", error)
    return NextResponse.json({ success: false, message: "Authentication failed" }, { status: 500 })
  }
}