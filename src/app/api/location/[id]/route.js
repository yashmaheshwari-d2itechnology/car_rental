import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { getRecordByKey, deleteRecordByKey, updateRecordByKey } from "@/utils/queryBuilder";

export async function GET(req, context) {
  try {
    await connectDB();
    const { id } = await context.params;

    const location = await getRecordByKey(
      COLLECTION_NAME.LOCATION,
      { _id: id },
      "-__v"
    );

    if (!location) {
      return Response.json(
        { success: false, message: "Location not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: location,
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

    const body = await req.json();

    const { id } = await context.params;

    const updatedLocation = await updateRecordByKey(
      COLLECTION_NAME.LOCATION,
      { _id: id },
      body,
      "-__v"
    );

    if (!updatedLocation) {
      return Response.json(
        { success: false, message: "Location not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Location updated successfully",
      data: updatedLocation,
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

    const deletedLocation = await deleteRecordByKey(
      COLLECTION_NAME.LOCATION,
      { _id: id }
    );

    if (!deletedLocation) {
      return Response.json(
        { success: false, message: "Location not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Location deleted successfully",
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}