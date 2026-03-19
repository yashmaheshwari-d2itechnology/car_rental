import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { COLLECTION_NAME } from "@/utils/constants"
import { sendOtpEmail } from "@/utils/email"


export async function POST(req) {
  await connectDB()

  const { name, email, phone, role, mode } = await req.json()

  const identifier = email || phone

  if (!identifier) {
    return NextResponse.json({
      success: false,
      message: "Email or phone is required",
    })
  }

  const isSignup = mode === "signup"
  const isLogin = !isSignup

  // Find user by email OR phone (populate role as needed)
  let user = await COLLECTION_NAME.USER.findOne({
    $or: [{ email }, { phone }],
  }).populate("user_type")

  // Signup: create or update user + assign role
  let roleDoc = null
  if (isSignup) {
    if (!name) {
      return NextResponse.json({ success: false, message: "Name is required for signup" })
    }
    if (!role) {
      return NextResponse.json({ success: false, message: "Role is required for signup" })
    }

    roleDoc = await COLLECTION_NAME.USER_TYPE.findOne({ role })
    if (!roleDoc) {
      return NextResponse.json({ success: false, message: "Invalid role" })
    }

    if (!user) {
      user = await COLLECTION_NAME.USER.create({
        name,
        email: email || null,
        phone: phone || null,
        user_type: roleDoc._id,
      })
      user = await COLLECTION_NAME.USER.findById(user._id).populate("user_type")
    } else {
      const updates = {}
      if (name && !user.name) updates.name = name
      if (email && !user.email) updates.email = email
      if (phone && !user.phone) updates.phone = phone

      const currentRole = user.user_type?.role
      if (!currentRole || currentRole !== role) {
        updates.user_type = roleDoc._id
      }

      if (Object.keys(updates).length) {
        await COLLECTION_NAME.USER.findByIdAndUpdate(user._id, updates, {
          new: true,
        })
        user = await COLLECTION_NAME.USER.findById(user._id).populate("user_type")
      }
    }
  }

  // Login requires an existing user
  if (isLogin) {
    if (!user) {
      return NextResponse.json({ success: false, message: "User not found" })
    }

    const currentRole = user.user_type?.role
    if (!currentRole) {
      return NextResponse.json({
        success: false,
        message: "User has no assigned role. Please signup first.",
      })
    }

    // If caller requested a specific role, ensure it matches
    if (role && currentRole !== role) {
      return NextResponse.json({
        success: false,
        message: "User is not registered with this role",
      })
    }
  }

  // 🔹 Generate OTP
  const isEmailSendEnabled = process.env.EMAIL_SEND === "true"

  const otp = isEmailSendEnabled ? Math.floor(100000 + Math.random() * 900000) : Number(process.env.MASTER_OTP)
  const expiry = new Date(Date.now() + 5 * 60 * 1000)

  let otpRecord = await COLLECTION_NAME.OTP_STATUS.findOne({
    $or: [{ email }, { phone }],
  })

  if (!otpRecord) {
    otpRecord = await COLLECTION_NAME.OTP_STATUS.create({
      email: email || null,
      phone: phone || null,
      otp,
      attempt_count: 0,
      max_attempts: 3,
      expire_time: expiry,
    })
  } else {
    otpRecord.otp = otp
    otpRecord.expire_time = expiry
    otpRecord.attempt_count = 0
    otpRecord.is_verified = false
    await otpRecord.save()
  }
  try {
    if (isEmailSendEnabled && email) {
      const emailRes = await sendOtpEmail(email, otp)

      if (!emailRes.success) {
        return NextResponse.json({
          success: false,
          message: "Failed to send OTP email",
        })
      }
    }
    return NextResponse.json({
      success: true,
      message: "OTP sent successfully",
    })
  } catch (error) {
    console.error("OTP Send Error:", error)

    return NextResponse.json({
      success: false,
      message: "Error sending OTP",
    })
  }
}