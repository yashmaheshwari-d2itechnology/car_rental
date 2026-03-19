import { NextResponse } from "next/server"
import { connectDB } from "@/lib/db"
import { COLLECTION_NAME } from "@/utils/constants"
import { generateToken, getTokenMaxAgeSeconds } from "@/utils/jwt"


export async function POST(req) {
  await connectDB()

  const { email, phone, otp, role, mode, name } = await req.json()

  const identifier = email || phone

  const otpRecord = await COLLECTION_NAME.OTP_STATUS
    .findOne({ $or: [{ email }, { phone }] })
    .sort({ create_time: -1 })

  if (!otpRecord) {
    return NextResponse.json({ success: false, message: "OTP not found" })
  }

  if (otpRecord.expire_time < new Date()) {
    return NextResponse.json({ success: false, message: "OTP expired" })
  }

  if (otpRecord.otp != otp) {
    return NextResponse.json({ success: false, message: "Invalid OTP" })
  }

  // Mark OTP as used
  otpRecord.is_verified = true
  await otpRecord.save()

  const isSignup = mode === "signup"
  const isLogin = !isSignup

  // Find user and populate role info
  let user = await COLLECTION_NAME.USER.findOne({
    $or: [{ email }, { phone }],
  }).populate("user_type")

  // Signup: create/update user and assign the requested role
  let resolvedRole = null
  if (isSignup) {
    if (!name) {
      return NextResponse.json({ success: false, message: "Name is required for signup" })
    }
    if (!role) {
      return NextResponse.json({ success: false, message: "Role is required for signup" })
    }

    const roleDoc = await COLLECTION_NAME.USER_TYPE.findOne({ role })
    if (!roleDoc) {
      return NextResponse.json({ success: false, message: "Invalid role" })
    }

    resolvedRole = role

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
      if (!currentRole) {
        updates.user_type = roleDoc._id
      } else if (currentRole !== role) {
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

  // Login: ensure user exists and has a role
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

    if (role) {
      const roleDoc = await COLLECTION_NAME.USER_TYPE.findOne({ role })
      if (!roleDoc) {
        return NextResponse.json({ success: false, message: "Invalid role" })
      }

      if (currentRole !== role) {
        return NextResponse.json({
          success: false,
          message: "User is not registered with this role",
        })
      }

      resolvedRole = role
    }

    // If no explicit role requested, use the stored role
    if (!resolvedRole) {
      resolvedRole = currentRole
    }
  }

  if (!resolvedRole) {
    return NextResponse.json({ success: false, message: "Unable to determine role" })
  }

  const token = generateToken(user, resolvedRole)
  const tokenMaxAge = getTokenMaxAgeSeconds()

  const response = NextResponse.json({
    success: true,
    role: resolvedRole,
    user: {
      userId: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
    },
  })

  response.cookies.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: tokenMaxAge,
  })

  return response
}