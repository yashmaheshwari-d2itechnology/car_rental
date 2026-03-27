import { connectDB } from "@/lib/db"
import mongoose from "mongoose"
import { NextResponse } from "next/server"

export async function GET() {
  await connectDB()
  const db = mongoose.connection.db

  const bookings = await db
    .collection("bookings")
    .aggregate([
      {
        $lookup: {
          from: "registeredvehicles",
          localField: "vehicle_id",
          foreignField: "_id",
          as: "vehicle",
        },
      },
      { $unwind: "$vehicle" },
    ])
    .toArray()

  return NextResponse.json(bookings)
}