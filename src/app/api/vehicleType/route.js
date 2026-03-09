import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { createRecord, getPaginatedRecords, countRecords } from "@/utils/queryBuilder";


export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const newVehicleType = await createRecord(
      COLLECTION_NAME.VEHICLE_TYPE,
      body
    );

    return Response.json({
      success: true,
      message: "Vehicle type created successfully",
      data: newVehicleType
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

    // Optional filter by status
    if (searchParams.get("vehicle_type_status")) {
      filter.vehicle_type_status =
        searchParams.get("vehicle_type_status");
    }

    const vehicleTypes = await getPaginatedRecords(
      COLLECTION_NAME.VEHICLE_TYPE,
      filter,
      page,
      limit,
      "-__v"
    );

    const total = await countRecords(
      COLLECTION_NAME.VEHICLE_TYPE,
      filter
    );

    return Response.json({
      success: true,
      total,
      page,
      limit,
      data: vehicleTypes
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}