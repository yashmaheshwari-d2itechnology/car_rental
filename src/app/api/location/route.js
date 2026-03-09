import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { getPaginatedRecords, countRecords, createRecord } from "@/utils/queryBuilder";

export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);

    const page = parseInt(searchParams.get("page")) || 1;
    const limit = parseInt(searchParams.get("limit")) || 10;

    const filter = {};

    // Filter by vehicle
    if (searchParams.get("vehicle_id")) {
      filter.vehicle_id = searchParams.get("vehicle_id");
    }

    // Optional nearby search
    const lat = searchParams.get("lat");
    const lng = searchParams.get("lng");
    const radius = searchParams.get("radius"); // in meters

    if (lat && lng && radius) {
      filter.location = {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [parseFloat(lng), parseFloat(lat)],
          },
          $maxDistance: parseInt(radius),
        },
      };
    }

    const data = await getPaginatedRecords(
      COLLECTION_NAME.LOCATION,
      filter,
      page,
      limit,
      "-__v"
    );

    const total = await countRecords(
      COLLECTION_NAME.LOCATION,
      filter
    );

    return Response.json({
      success: true,
      total,
      page,
      limit,
      data,
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const newLocation = await createRecord(
      COLLECTION_NAME.LOCATION,
      body
    );

    return Response.json({
      success: true,
      message: "Location created successfully",
      data: newLocation,
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}