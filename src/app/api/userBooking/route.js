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

    // Filter by user
    if (searchParams.get("user")) {
      filter.user = searchParams.get("user");
    }

    // Filter by vehicle
    if (searchParams.get("registered_vehicle")) {
      filter.registered_vehicle =
        searchParams.get("registered_vehicle");
    }

    // Filter by booking status
    if (searchParams.get("booking_status")) {
      filter.booking_status =
        searchParams.get("booking_status");
    }

    // Date range filter
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");

    if (startDate || endDate) {
      filter.booking_start_date = {};
      if (startDate) {
        filter.booking_start_date.$gte = new Date(startDate);
      }
      if (endDate) {
        filter.booking_start_date.$lte = new Date(endDate);
      }
    }

    const data = await getPaginatedRecords(
      COLLECTION_NAME.USER_BOOKING,
      filter,
      page,
      limit,
      "-__v"
    );

    const total = await countRecords(
      COLLECTION_NAME.USER_BOOKING,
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

    const newBooking = await createRecord(
      COLLECTION_NAME.USER_BOOKING,
      body
    );

    return Response.json({
      success: true,
      message: "Booking created successfully",
      data: newBooking,
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}