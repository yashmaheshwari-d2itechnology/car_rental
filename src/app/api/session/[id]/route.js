import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { updateRecordByKey, getRecordByKey, deleteRecordByKey } from "@/utils/queryBuilder";

export async function GET(req, context) {
  try {
    await connectDB();

    const { id } = await context.params;
    const session = await getRecordByKey(
      COLLECTION_NAME.SESSION,
      { _id: id },
      "-__v"
    );

    if (!session) {
      return Response.json(
        { success: false, message: "Session not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: session,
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

    const updatedSession = await updateRecordByKey(
      COLLECTION_NAME.SESSION,
      { _id: id },
      body,
      "-__v"
    );

    if (!updatedSession) {
      return Response.json(
        { success: false, message: "Session not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Session updated successfully",
      data: updatedSession,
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
    const deletedSession = await deleteRecordByKey(
      COLLECTION_NAME.SESSION,
      { _id: id }
    );

    if (!deletedSession) {
      return Response.json(
        { success: false, message: "Session not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "Session deleted successfully",
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}