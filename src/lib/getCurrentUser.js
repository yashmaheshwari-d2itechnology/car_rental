import { cookies } from "next/headers"
import jwt from "jsonwebtoken"
import mongoose from "mongoose"
import { connectDB } from "./db"

export async function getCurrentUser() {
  try {
    await connectDB()
    const cookieStore = await cookies()
    const token = cookieStore.get("token")?.value
    if (!token) return null
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const db = mongoose.connection.db
    const user = await db.collection("users").findOne({
      _id: new mongoose.Types.ObjectId(decoded.userId),
    })
    if (!user) return null
    return {
      _id: user._id,
      name: user.name,
      email: user.email,
    }
  } catch (error) {
    console.error("getCurrentUser error:", error)
    return null
  }
}