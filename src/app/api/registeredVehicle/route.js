import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { createRecord, getPaginatedRecords, countRecords } from "@/utils/queryBuilder";
import path from "path"
import fs from "fs"

export async function POST(req) {
  try {
    await connectDB()

    const formData = await req.formData()

    const body = Object.fromEntries(formData)

    const files = formData.getAll("vehicle_images")
    const imageUrls = []

    for (const file of files) {
      if (file && file.name) {
        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)

        const fileName = Date.now() + "-" + file.name
        const filePath = path.join(process.cwd(), "public/uploads", fileName)

        fs.writeFileSync(filePath, buffer)

        imageUrls.push(`/uploads/${fileName}`)
      }
    }

    body.vehicle_images = imageUrls

    const newVehicle = await createRecord(
      COLLECTION_NAME.REGISTERED_VEHICLE,
      body
    )

    return Response.json({
      success: true,
      data: newVehicle,
    })
  } catch (err) {
    return Response.json({ success: false, message: err.message })
  }
}

export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);

    const page = parseInt(searchParams.get("page")) || 1;
    const limit = parseInt(searchParams.get("limit")) || 10;

    const filter = {};

    // Optional filtering
    if (searchParams.get("vehicle_booking_status")) {
      filter.vehicle_booking_status =
        searchParams.get("vehicle_booking_status");
    }

    if (searchParams.get("vendor_id")) {
      filter.vendor_id = searchParams.get("vendor_id");
    }

    const vehicles = await getPaginatedRecords(
      COLLECTION_NAME.REGISTERED_VEHICLE,
      filter,
      page,
      limit,
      "-__v"
    );

    const total = await countRecords(
      COLLECTION_NAME.REGISTERED_VEHICLE,
      filter
    );

    return Response.json({
      success: true,
      total,
      page,
      limit,
      data: vehicles
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}