import { connectDB } from "@/lib/db";
import { COLLECTION_NAME } from "@/utils/constants";
import { getRecordByKey, updateRecordByKey, deleteRecordByKey } from "@/utils/queryBuilder";
import path from "path"
import fs from "fs" 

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


export async function PUT(req, { params }) {
  try {
    await connectDB()
    const contentType = req.headers.get("content-type") || ""
    const body = {}

    if (contentType.includes("application/json")) {
      Object.assign(body, await req.json())
    } else {
      const formData = await req.formData()
      Object.assign(body, Object.fromEntries(formData))

      if (body.vehicle_year) body.vehicle_year = Number(body.vehicle_year)
      if (body.vehicle_rate) body.vehicle_rate = Number(body.vehicle_rate)
      if (body.seatingcapacity) body.seatingcapacity = Number(body.seatingcapacity)

      const files = formData.getAll("vehicle_images")
      const imageUrls = []

      for (const file of files) {
        if (!file || !file.name) continue

        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)

        const fileName = `${Date.now()}-${file.name.replace(/\s/g, "")}`
        const filePath = path.join(process.cwd(), "public/uploads", fileName)

        fs.writeFileSync(filePath, buffer)
        imageUrls.push(`/uploads/${fileName}`)
      }

      if (imageUrls.length > 0) {
        body.vehicle_images = imageUrls
      }
    }

    const updatedVehicle = await updateRecordByKey(
      COLLECTION_NAME.REGISTERED_VEHICLE,
      { _id: params.id },
      body,
      "-__v"
    )

    if (!updatedVehicle) {
      return Response.json(
        { success: false, message: "Vehicle not found" },
        { status: 404 }
      )
    }

    return Response.json({
      success: true,
      message: "Vehicle updated successfully",
      data: updatedVehicle,
    })
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    )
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