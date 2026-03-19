import jwt from "jsonwebtoken"

const SECRET = process.env.JWT_SECRET || "change_this_secret"
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "15m"

function parseJwtExpiresToSeconds(value) {
  if (!value) return 0
  if (typeof value === "number") return value
  const match = /^([0-9]+)([smhd])$/.exec(String(value).trim())
  if (match) {
    const amount = parseInt(match[1], 10)
    const unit = match[2]
    const multipliers = { s: 1, m: 60, h: 3600, d: 86400 }
    return amount * (multipliers[unit] || 0)
  }
  const parsed = parseInt(value, 10)
  return Number.isNaN(parsed) ? 0 : parsed
}

export function getTokenMaxAgeSeconds() {
  const seconds = parseJwtExpiresToSeconds(JWT_EXPIRES_IN)
  return seconds > 0 ? seconds : 60 * 15
}

export function generateToken(user, role) {
  return jwt.sign(
    {
      userId: user._id,
      role,
    },
    SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  )
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET)
  } catch (err) {
    return null
  }
}

