import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { getRecordByKey, deleteRecordByKey, updateRecordByKey } from "@/utils/queryBuilder";

export async function GET(req, context) {
  try {
    await connectDB();

    const { id } = await context.params;

    const transaction = await getRecordByKey(
      COLLECTION_NAME.TRANSACTION,
      { _id: id },
      "-__v"
    );

    if (!transaction) {
      return Response.json(
        { success: false, message: "Transaction not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: transaction,
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}


export async function PUT(req, context) {
  try {
    await connectDB();

    const { id } = await context.params;
    const body = await req.json();

    const updatedTransaction = await updateRecordByKey(
      COLLECTION_NAME.TRANSACTION,
      { _id: id },
      body,
      "-__v"
    );

    if (!updatedTransaction) {
      return Response.json(
        { success: false, message: "Transaction not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Transaction updated successfully",
      data: updatedTransaction,
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}


export async function DELETE(req, context) {
  try {
    await connectDB();

    const { id } = await context.params;

    const deletedTransaction = await deleteRecordByKey(
      COLLECTION_NAME.TRANSACTION,
      { _id: id }
    );

    if (!deletedTransaction) {
      return Response.json(
        { success: false, message: "Transaction not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Transaction deleted successfully",
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}