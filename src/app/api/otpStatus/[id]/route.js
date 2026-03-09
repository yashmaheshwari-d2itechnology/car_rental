import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { deleteRecordByKey, updateRecordByKey, getRecordByKey } from "@/utils/queryBuilder";

export async function GET(req, context) {
  try {
    await connectDB();

    const { id } = await context.params;

    const otp = await getRecordByKey(
      COLLECTION_NAME.OTP_STATUS,
      { _id: id },
      "-__v"
    );

    if (!otp) {
      return Response.json(
        { success: false, message: "OTP record not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      data: otp,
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

    const updatedOtp = await updateRecordByKey(
      COLLECTION_NAME.OTP_STATUS,
      { _id: id },
      body,
      "-__v"
    );

    if (!updatedOtp) {
      return Response.json(
        { success: false, message: "OTP record not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "OTP updated successfully",
      data: updatedOtp,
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
    const deletedOtp = await deleteRecordByKey(
      COLLECTION_NAME.OTP_STATUS,
      { _id: id }
    );

    if (!deletedOtp) {
      return Response.json(
        { success: false, message: "OTP record not found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      message: "OTP deleted successfully",
    });

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}