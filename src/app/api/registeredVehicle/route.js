import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { createRecord, getPaginatedRecords, countRecords } from "@/utils/queryBuilder";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const newVehicle = await createRecord(
      COLLECTION_NAME.REGISTERED_VEHICLE,
      body
    );

    return Response.json({
      success: true,
      message: "Vehicle registered successfully",
      data: newVehicle
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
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