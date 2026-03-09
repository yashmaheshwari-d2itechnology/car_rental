import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { getRecordByKey, updateRecordByKey, deleteRecordByKey } from "@/utils/queryBuilder";

export async function GET(req, context) {
  try {
    await connectDB();
    
    const { id } = await context.params;

    const userType = await getRecordByKey(
      COLLECTION_NAME.USER_TYPE,
      { _id: id },
      "-__v"
    );

    if (!userType) {
      return Response.json(
        { success: false, message: "User type not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: userType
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

    const updatedUserType = await updateRecordByKey(
      COLLECTION_NAME.USER_TYPE,
      { _id: id },
      body,
      "-__v"
    );

    if (!updatedUserType) {
      return Response.json(
        { success: false, message: "User type not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "User type updated successfully",
      data: updatedUserType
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

    const deletedUserType = await deleteRecordByKey(
      COLLECTION_NAME.USER_TYPE,
      { _id: id }
    );

    if (!deletedUserType) {
      return Response.json(
        { success: false, message: "User type not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "User type deleted successfully"
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}