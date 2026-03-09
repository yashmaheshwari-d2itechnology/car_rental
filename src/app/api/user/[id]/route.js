import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { getRecordByKey, updateRecordByKey, deleteRecordByKey } from "@/utils/queryBuilder";


export async function GET(req, context) {
  try {
    await connectDB();
    const { id } = await context.params;

    const user = await getRecordByKey(
      COLLECTION_NAME.USER,
      { _id: id },
      "-__v"
    );

    if (!user) {
      return Response.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: user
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

    const updatedUser = await updateRecordByKey(
      COLLECTION_NAME.USER,
      { _id: id },
      body,
      "-__v"
    );

    if (!updatedUser) {
      return Response.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "User updated successfully",
      data: updatedUser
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

    const deletedUser = await deleteRecordByKey(
      COLLECTION_NAME.USER,
      { _id: id }
    );

    if (!deletedUser) {
      return Response.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "User deleted successfully"
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}