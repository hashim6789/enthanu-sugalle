import argon2 from 'argon2';

export async function verifyPassword(
  hashedPassword: string,
  plainPassword: string,
): Promise<boolean> {
  return await argon2.verify(hashedPassword, plainPassword);
}
