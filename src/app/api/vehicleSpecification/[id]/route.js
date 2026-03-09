import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { deleteRecordByKey, updateRecordByKey, getRecordByKey } from "@/utils/queryBuilder";

export async function GET(req, context) {
  try {
    await connectDB();

    const { id } = await context.params;

    const specification = await getRecordByKey(
      COLLECTION_NAME.VEHICLE_SPECIFICATION,
      { _id: id },
      "-__v"
    );

    if (!specification) {
      return Response.json(
        { success: false, message: "Vehicle specification not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: specification,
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

    const updatedSpecification = await updateRecordByKey(
      COLLECTION_NAME.VEHICLE_SPECIFICATION,
      { _id: id },
      body,
      "-__v"
    );

    if (!updatedSpecification) {
      return Response.json(
        { success: false, message: "Vehicle specification not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Vehicle specification updated successfully",
      data: updatedSpecification,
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

    const deletedSpecification = await deleteRecordByKey(
      COLLECTION_NAME.VEHICLE_SPECIFICATION,
      { _id: id }
    );

    if (!deletedSpecification) {
      return Response.json(
        { success: false, message: "Vehicle specification not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Vehicle specification deleted successfully",
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}