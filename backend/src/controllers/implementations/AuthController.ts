import { IAuthService } from '@/services';
import { IAuthController } from '../interfaces';
import { Request, Response } from 'express';
import { loginSchema, signupSchema } from '@/schemas';
import { setCookie, validateRequest } from '@/utils';
import { authErrorMessages, cookieSetting, HttpStatus } from '@/constants';
import { AppError } from '@/middlewares';

export class AuthController implements IAuthController {
  // eslint-disable-next-line no-unused-vars
  constructor(private _service: IAuthService) {}

  async login(req: Request, res: Response): Promise<void> {
    const result = validateRequest(loginSchema, req);

    if (!result.success) {
      throw new AppError(result.message, HttpStatus.BAD_REQUEST);
    }

    const authResult = await this._service.login(result.data);

    if (!authResult) {
      throw new AppError(authErrorMessages.INVALID_CREDENTIALS, HttpStatus.UNAUTHORIZED);
    }

    setCookie(
      res,
      cookieSetting.ACCESS_TOKEN_COOKIE,
      authResult.accessToken,
      cookieSetting.ACCESS_TOKEN_EXPIRES_MS,
    );
    setCookie(
      res,
      cookieSetting.REFRESH_TOKEN_COOKIE,
      authResult.accessToken,
      cookieSetting.REFRESH_TOKEN_EXPIRES_MS,
    );

    res.status(HttpStatus.OK).json(authResult.user);
  }

  async signup(req: Request, res: Response): Promise<void> {
    const result = validateRequest(signupSchema, req);

    if (!result.success) {
      throw new AppError(result.message, HttpStatus.BAD_REQUEST);
    }

    const authResult = await this._service.signup(result.data);

    if (!authResult) {
      throw new AppError(authErrorMessages.INVALID_CREDENTIALS, HttpStatus.UNAUTHORIZED);
    }

    setCookie(
      res,
      cookieSetting.ACCESS_TOKEN_COOKIE,
      authResult.accessToken,
      cookieSetting.ACCESS_TOKEN_EXPIRES_MS,
    );
    setCookie(
      res,
      cookieSetting.REFRESH_TOKEN_COOKIE,
      authResult.accessToken,
      cookieSetting.REFRESH_TOKEN_EXPIRES_MS,
    );
    res.status(HttpStatus.CREATED).json(authResult.user);
  }
}
