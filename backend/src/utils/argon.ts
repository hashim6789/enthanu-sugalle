import argon2 from 'argon2';

/**
 * Hashes a plain text password using Argon2.
 */
export async function hashPassword(plainPassword: string): Promise<string> {
  return await argon2.hash(plainPassword);
}

/**
 * Verifies a plain text password against a hashed password.
 */
export async function verifyPassword(
  hashedPassword: string,
  plainPassword: string,
): Promise<boolean> {
  return await argon2.verify(hashedPassword, plainPassword);
}
