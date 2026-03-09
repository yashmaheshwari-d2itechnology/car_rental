import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { getRecordByKey, updateRecordByKey, deleteRecordByKey } from "@/utils/queryBuilder";

export async function GET(req, context) {
  try {
    await connectDB();

    const { id } = await context.params;

    const vehicle = await getRecordByKey(
      COLLECTION_NAME.REGISTERED_VEHICLE,
      { _id: id },
      "-__v"
    );

    if (!vehicle) {
      return Response.json(
        { success: false, message: "Vehicle not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: vehicle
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

    const updatedVehicle = await updateRecordByKey(
      COLLECTION_NAME.REGISTERED_VEHICLE,
      { _id: id },
      body,
      "-__v"
    );

    if (!updatedVehicle) {
      return Response.json(
        { success: false, message: "Vehicle not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Vehicle updated successfully",
      data: updatedVehicle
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

    const deletedVehicle = await deleteRecordByKey(
      COLLECTION_NAME.REGISTERED_VEHICLE,
      { _id: id }
    );

    if (!deletedVehicle) {
      return Response.json(
        { success: false, message: "Vehicle not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Vehicle deleted successfully"
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}