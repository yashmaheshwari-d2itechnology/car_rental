import { verifyToken } from "@/utils/jwt"

export function getCurrentUser() {
  if (typeof window === "undefined") return null
  const token = document.cookie
    .split("; ")
    .find((row) => row.startsWith("token="))
    ?.split("=")[1]
  if (!token) return null
  return verifyToken(token)
}