import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { createRecord, getPaginatedRecords, countRecords } from "@/utils/queryBuilder";

export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();
    const newUser = await createRecord(COLLECTION_NAME.USER, body);
    return Response.json({
      success: true,
      message: "User created successfully",
      data: newUser,
    });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 },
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

    if (searchParams.get("verification_status")) {
      filter.verification_status = searchParams.get("verification_status");
    }

    // Allow fetching by phone or email (useful for client-side auth lookups)
    if (searchParams.get("phone")) {
      filter.phone = searchParams.get("phone");
    }

    if (searchParams.get("email")) {
      filter.email = searchParams.get("email");
    }

    const users = await getPaginatedRecords(
      COLLECTION_NAME.USER,
      filter,
      page,
      limit,
      "-__v",
    );

    const total = await countRecords(COLLECTION_NAME.USER, filter);

    return Response.json({
      success: true,
      total,
      page,
      limit,
      data: users,
    });
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 },
    );
  }
}
