/* eslint-disable no-unused-vars */
import { LoginRequestDto, LoginResponseDTO, SignupRequestDto } from '@/dtos';

export interface IAuthService {
  login(credentials: LoginRequestDto): Promise<LoginResponseDTO>;
  signup(credentials: SignupRequestDto): Promise<LoginResponseDTO>;
  fetchMe(email: string): Promise<LoginResponseDTO>;
}
