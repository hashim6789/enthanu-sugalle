import { UserRole } from '@/types';
import jwt, { SignOptions } from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

interface TokenPayload {
  sub: string;
  role: UserRole;
}

export function generateToken(
  payload: TokenPayload,
  options: SignOptions = { expiresIn: '15m' },
): string {
  return jwt.sign(payload, JWT_SECRET, options);
}

export function verifyToken(token: string): TokenPayload {
  return jwt.verify(token, JWT_SECRET) as TokenPayload;
}
