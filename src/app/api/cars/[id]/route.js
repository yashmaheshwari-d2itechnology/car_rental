import { connectDB } from "@/lib/db";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET(req, context) {
  await connectDB();
  const db = mongoose.connection.db;
  const { params } = context;   // get params from context
  const { id } = await params;  // ✅ IMPORTANT FIX
  console.log(id);
  const car = await db
    .collection("registeredvehicles")
    .findOne({ _id: new mongoose.Types.ObjectId(id) });
  return NextResponse.json(car);
}