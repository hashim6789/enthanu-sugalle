import { Request, Response, NextFunction } from 'express';
import { AppError } from '@/middlewares';
import { authErrorMessages, cookieSetting, HttpStatus } from '@/constants';
import { verifyToken } from '@/utils';
import { TokenExpiredError, JsonWebTokenError } from 'jsonwebtoken';

export const authenticationMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  const token = req.cookies?.[cookieSetting.ACCESS_TOKEN_COOKIE];

  if (!token) {
    throw new AppError(authErrorMessages.UNAUTHORIZED, HttpStatus.UNAUTHORIZED);
  }

  try {
    const decoded = verifyToken(token);

    req.user = {
      email: decoded.sub,
      role: decoded.role,
    };

    next();
  } catch (error) {
    if (error instanceof TokenExpiredError) {
      console.warn('Access token expired:', error);
      throw new AppError(authErrorMessages.TOKEN_EXPIRED, HttpStatus.UNAUTHORIZED);
    }

    if (error instanceof JsonWebTokenError) {
      console.warn('Invalid token:', error);
      throw new AppError(authErrorMessages.INVALID_TOKEN, HttpStatus.UNAUTHORIZED);
    }

    console.error('Unexpected token verification error:', error);
    throw new AppError(authErrorMessages.UNAUTHORIZED, HttpStatus.UNAUTHORIZED);
  }
};
