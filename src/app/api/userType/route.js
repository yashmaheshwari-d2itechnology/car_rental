import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { createRecord, getPaginatedRecords, countRecords } from "@/utils/queryBuilder";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const newUserType = await createRecord(
      COLLECTION_NAME.USER_TYPE,
      body
    );

    return Response.json({
      success: true,
      message: "User type created successfully",
      data: newUserType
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

    if (searchParams.get("role")) {
      filter.role = searchParams.get("role");
    }

    const userTypes = await getPaginatedRecords(
      COLLECTION_NAME.USER_TYPE,
      filter,
      page,
      limit,
      "-__v"
    );

    const total = await countRecords(
      COLLECTION_NAME.USER_TYPE,
      filter
    );

    return Response.json({
      success: true,
      total,
      page,
      limit,
      data: userTypes
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}