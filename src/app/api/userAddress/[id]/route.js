import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { getRecordByKey, updateRecordByKey, deleteRecordByKey } from "@/utils/queryBuilder";

export async function GET(req, context) {
  try {
    await connectDB();

    const { id } = await context.params;

    const address = await getRecordByKey(
      COLLECTION_NAME.USER_ADDRESS,
      { _id: id },
      "-__v"
    );

    if (!address) {
      return Response.json(
        { success: false, message: "Address not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: address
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

    const updatedAddress = await updateRecordByKey(
      COLLECTION_NAME.USER_ADDRESS,
      { _id: id },
      body,
      "-__v"
    );

    if (!updatedAddress) {
      return Response.json(
        { success: false, message: "Address not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Address updated successfully",
      data: updatedAddress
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

    const deletedAddress = await deleteRecordByKey(
      COLLECTION_NAME.USER_ADDRESS,
      { _id: id }
    );

    if (!deletedAddress) {
      return Response.json(
        { success: false, message: "Address not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Address deleted successfully"
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}