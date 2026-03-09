import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { getRecordByKey, deleteRecordByKey, updateRecordByKey } from "@/utils/queryBuilder";

export async function GET(req, context) {
  try {
    await connectDB();

    const { id } = await context.params;

    const booking = await getRecordByKey(
      COLLECTION_NAME.USER_BOOKING,
      { _id: id },
      "-__v"
    );

    if (!booking) {
      return Response.json(
        { success: false, message: "Booking not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: booking,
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

    const updatedBooking = await updateRecordByKey(
      COLLECTION_NAME.USER_BOOKING,
      { _id: id },
      body,
      "-__v"
    );

    if (!updatedBooking) {
      return Response.json(
        { success: false, message: "Booking not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Booking updated successfully",
      data: updatedBooking,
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
    const deletedBooking = await deleteRecordByKey(
      COLLECTION_NAME.USER_BOOKING,
      { _id: id }
    );

    if (!deletedBooking) {
      return Response.json(
        { success: false, message: "Booking not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Booking deleted successfully",
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}