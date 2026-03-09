import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import {  createRecord, getPaginatedRecords, countRecords } from "@/utils/queryBuilder";

export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);

    const page = parseInt(searchParams.get("page")) || 1;
    const limit = parseInt(searchParams.get("limit")) || 10;

    const filter = {};

    if (searchParams.get("fueltype")) {
      filter.fueltype = searchParams.get("fueltype");
    }

    if (searchParams.get("transmission")) {
      filter.transmission = searchParams.get("transmission");
    }

    const data = await getPaginatedRecords(
      COLLECTION_NAME.VEHICLE_SPECIFICATION,
      filter,
      page,
      limit,
      "-__v"
    );

    const total = await countRecords(
      COLLECTION_NAME.VEHICLE_SPECIFICATION,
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

    const newSpecification = await createRecord(
      COLLECTION_NAME.VEHICLE_SPECIFICATION,
      body
    );

    return Response.json({
      success: true,
      message: "Vehicle specification created successfully",
      data: newSpecification,
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}