import { IUserRepository } from '@/repositories';
import { IAuthService } from '../interfaces';
import { LoginRequestDto, LoginResponseDTO } from '@/dtos';
import { AppError } from '@/middlewares';
import { authErrorMessages, HttpStatus } from '@/constants';
import { generateToken, verifyPassword } from '@/utils';

export class AuthService implements IAuthService {
  // eslint-disable-next-line no-unused-vars
  constructor(private _repository: IUserRepository) {}

  async login(credentials: LoginRequestDto): Promise<LoginResponseDTO> {
    const user = await this._repository.findOne({ email: credentials.email });

    if (!user) {
      throw new AppError(authErrorMessages.INVALID_CREDENTIALS, HttpStatus.UNAUTHORIZED);
    }

    const isPasswordValid = await verifyPassword(user.password, credentials.password);
    if (!isPasswordValid) {
      throw new AppError(authErrorMessages.INVALID_CREDENTIALS, HttpStatus.UNAUTHORIZED);
    }

    const payload = { sub: user.email, role: user.role };

    const accessToken = generateToken(payload, { expiresIn: '15m' });
    const refreshToken = generateToken(payload, { expiresIn: '7d' });
    return {
      accessToken,
      refreshToken,
    };
  }
}
