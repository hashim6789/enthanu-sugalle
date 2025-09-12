import { IUserRepository } from '@/repositories';
import { IAuthService } from '../interfaces';
import { LoginRequestDto, LoginResponseDTO, mapUserToResponseDTO, SignupRequestDto } from '@/dtos';
import { AppError } from '@/middlewares';
import { authErrorMessages, HttpStatus } from '@/constants';
import { generateToken, hashPassword, verifyPassword } from '@/utils';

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
      user: mapUserToResponseDTO(user),
    };
  }

  async signup(credentials: SignupRequestDto): Promise<LoginResponseDTO> {
    const existingUser = await this._repository.findOne({ email: credentials.email });

    if (existingUser) {
      throw new AppError(authErrorMessages.EMAIL_ALREADY_EXISTS, HttpStatus.CONFLICT);
    }

    const hashedPassword = await hashPassword(credentials.password);

    const newUser = await this._repository.create({
      email: credentials.email,
      password: hashedPassword,
      userName: credentials.userName,
      role: 'user',
    });

    const payload = { sub: newUser.email, role: newUser.role };

    const accessToken = generateToken(payload, { expiresIn: '15m' });
    const refreshToken = generateToken(payload, { expiresIn: '7d' });

    return {
      accessToken,
      refreshToken,
      user: mapUserToResponseDTO(newUser),
    };
  }

  async fetchMe(email: string): Promise<LoginResponseDTO> {
    const user = await this._repository.findOne({ email });

    if (!user) {
      throw new AppError(authErrorMessages.USER_NOT_FOUND, HttpStatus.NOTFOUND);
    }

    const payload = { sub: user.email, role: user.role };

    const accessToken = generateToken(payload, { expiresIn: '15m' });
    const refreshToken = generateToken(payload, { expiresIn: '7d' });

    return {
      accessToken,
      refreshToken,
      user: mapUserToResponseDTO(user),
    };
  }
}
