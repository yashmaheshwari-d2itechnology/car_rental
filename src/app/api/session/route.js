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

    // Filter by user_id
    if (searchParams.get("user_id")) {
      filter.user_id = searchParams.get("user_id");
    }

    // Filter by session_token
    if (searchParams.get("session_token")) {
      filter.session_token = searchParams.get("session_token");
    }

    const data = await getPaginatedRecords(
      COLLECTION_NAME.SESSION,
      filter,
      page,
      limit,
      "-__v"
    );

    const total = await countRecords(
      COLLECTION_NAME.SESSION,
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

    const newSession = await createRecord(
      COLLECTION_NAME.SESSION,
      body
    );

    return Response.json({
      success: true,
      message: "Session created successfully",
      data: newSession,
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}