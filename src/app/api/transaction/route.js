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

    // Filter by transaction status
    if (searchParams.get("transactionStatus")) {
      filter.transactionStatus = searchParams.get("transactionStatus");
    }

    // Filter by payment method
    if (searchParams.get("paymentMethod")) {
      filter.paymentMethod = searchParams.get("paymentMethod");
    }

    // Date range filter
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");

    if (startDate || endDate) {
      filter.transactionDate = {};
      if (startDate) {
        filter.transactionDate.$gte = new Date(startDate);
      }
      if (endDate) {
        filter.transactionDate.$lte = new Date(endDate);
      }
    }

    const data = await getPaginatedRecords(
      COLLECTION_NAME.TRANSACTION,
      filter,
      page,
      limit,
      "-__v"
    );

    const total = await countRecords(
      COLLECTION_NAME.TRANSACTION,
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

    const newTransaction = await createRecord(
      COLLECTION_NAME.TRANSACTION,
      body
    );

    return Response.json({
      success: true,
      message: "Transaction created successfully",
      data: newTransaction,
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}