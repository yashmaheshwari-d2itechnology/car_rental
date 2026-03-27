import { connectDB } from "@/lib/db";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET() {
  await connectDB();
  const db = mongoose.connection.db;
  const cars = await db
    .collection("registeredvehicles")
    .find({ is_listed: true })
    .toArray();
  return NextResponse.json(cars);
}