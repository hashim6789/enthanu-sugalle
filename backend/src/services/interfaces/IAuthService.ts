/* eslint-disable no-unused-vars */
import { LoginRequestDto, LoginResponseDTO } from '@/dtos';

export interface IAuthService {
  login(credentials: LoginRequestDto): Promise<LoginResponseDTO>;
}
