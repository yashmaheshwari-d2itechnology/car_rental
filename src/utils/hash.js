import bcrypt from "bcryptjs";

// salt rounds to use when hashing tokens
const SALT_ROUNDS = 10;

export function hashToken(token) {
  // return promise
  return bcrypt.hash(token, SALT_ROUNDS);
}

export function verifyTokenHash(token, hashed) {
  return bcrypt.compare(token, hashed);
}
