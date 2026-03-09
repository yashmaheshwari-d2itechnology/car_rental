import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { getRecordByKey, updateRecordByKey, deleteRecordByKey } from "@/utils/queryBuilder";

export async function GET(req, context) {
  try {
    await connectDB();

    const { id } = await context.params;

    const vehicleType = await getRecordByKey(
      COLLECTION_NAME.VEHICLE_TYPE,
      { _id: id },
      "-__v"
    );

    if (!vehicleType) {
      return Response.json(
        { success: false, message: "Vehicle type not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: vehicleType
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

    const updatedVehicleType = await updateRecordByKey(
      COLLECTION_NAME.VEHICLE_TYPE,
      { _id: id },
      body,
      "-__v"
    );

    if (!updatedVehicleType) {
      return Response.json(
        { success: false, message: "Vehicle type not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Vehicle type updated successfully",
      data: updatedVehicleType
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

    const deletedVehicleType = await deleteRecordByKey(
      COLLECTION_NAME.VEHICLE_TYPE,
      { _id: id }
    );

    if (!deletedVehicleType) {
      return Response.json(
        { success: false, message: "Vehicle type not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Vehicle type deleted successfully"
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}