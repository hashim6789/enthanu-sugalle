import { IAuthService } from '@/services';
import { IAuthController } from '../interfaces';
import { Request, Response } from 'express';
import { loginSchema, signupSchema } from '@/schemas';
import { clearCookie, setCookie, validateRequest } from '@/utils';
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

    const { accessToken, refreshToken } = authResult;
    this.setAccessAndRefreshTokensToCookie(res, accessToken, refreshToken);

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

    const { accessToken, refreshToken } = authResult;
    this.setAccessAndRefreshTokensToCookie(res, accessToken, refreshToken);

    res.status(HttpStatus.CREATED).json(authResult.user);
  }

  async fetchMe(req: Request, res: Response): Promise<void> {
    const email = req.user?.email;

    if (!email) {
      throw new AppError(authErrorMessages.UNAUTHORIZED, HttpStatus.UNAUTHORIZED);
    }

    const authResult = await this._service.fetchMe(email);

    if (!authResult) {
      throw new AppError(authErrorMessages.USER_NOT_FOUND, HttpStatus.NOTFOUND);
    }

    const { accessToken, refreshToken } = authResult;
    this.setAccessAndRefreshTokensToCookie(res, accessToken, refreshToken);

    res.status(HttpStatus.OK).json(authResult.user);
  }

  async logout(req: Request, res: Response): Promise<void> {
    this.clearAccessAndRefreshTokensFromCookie(res);
    res.status(HttpStatus.OK).json(true);
  }

  private setAccessAndRefreshTokensToCookie(
    res: Response,
    accessToken: string,
    refreshToken: string,
  ) {
    setCookie(
      res,
      cookieSetting.ACCESS_TOKEN_COOKIE,
      accessToken,
      cookieSetting.ACCESS_TOKEN_EXPIRES_MS,
    );
    setCookie(
      res,
      cookieSetting.REFRESH_TOKEN_COOKIE,
      refreshToken,
      cookieSetting.REFRESH_TOKEN_EXPIRES_MS,
    );
  }

  private clearAccessAndRefreshTokensFromCookie(res: Response) {
    clearCookie(res, cookieSetting.ACCESS_TOKEN_COOKIE);
    clearCookie(res, cookieSetting.REFRESH_TOKEN_COOKIE);
  }
}
