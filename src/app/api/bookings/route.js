import { connectDB } from "@/lib/db"
import mongoose from "mongoose"
import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/getCurrentUser"

export async function POST(req) {
  try {
    await connectDB()
    const db = mongoose.connection.db

    const body = await req.json()
    const user = await getCurrentUser()
    const newBooking = {
      user_id: new mongoose.Types.ObjectId(user._id), // 👈 required
      vehicle_id: new mongoose.Types.ObjectId(body.vehicle_id),
      vendor_id: new mongoose.Types.ObjectId(body.vendor_id),
      start_date: new Date(body.start_date),
      end_date: new Date(body.end_date),
      from_location: body.from_location,
      to_location: body.to_location,
      total_price: body.total_price,
      status: "Pending",
      payment_status: "Pending",
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await db.collection("bookings").insertOne(newBooking)

    return NextResponse.json({
      success: true,
      message: "Booking created",
      data: result,
    })

  } catch (error) {
    console.error(error)
    return NextResponse.json({ success: false, error: error.message })
  }
}