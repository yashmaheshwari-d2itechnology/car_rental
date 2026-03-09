import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { createRecord, getPaginatedRecords, countRecords } from "@/utils/queryBuilder";

export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);

    const page = parseInt(searchParams.get("page")) || 1;
    const limit = parseInt(searchParams.get("limit")) || 10;

    const filter = {};

    if (searchParams.get("phone")) {
      filter.phone = searchParams.get("phone");
    }

    if (searchParams.get("is_verified")) {
      filter.is_verified =
        searchParams.get("is_verified") === "true";
    }

    const data = await getPaginatedRecords(
      COLLECTION_NAME.OTP_STATUS,
      filter,
      page,
      limit,
      "-__v"
    );

    const total = await countRecords(
      COLLECTION_NAME.OTP_STATUS,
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

    const newOtp = await createRecord(
      COLLECTION_NAME.OTP_STATUS,
      body
    );

    return Response.json({
      success: true,
      message: "OTP record created successfully",
      data: newOtp,
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}