import { IAuthService } from '@/services';
import { IAuthController } from '../interfaces';
import { Request, Response } from 'express';
import { loginSchema } from '@/schemas';
import { validateRequest } from '@/utils';
import { authErrorMessages, HttpStatus } from '@/constants';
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

    res.status(HttpStatus.OK).json(authResult);
  }
}
