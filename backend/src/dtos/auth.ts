import { z } from 'zod';
import { loginSchema, signupSchema } from '@/schemas';
import { UserRole } from '@/types';
import { IUser } from '@/models';

export type LoginRequestDto = z.infer<typeof loginSchema>;

export interface LoginResponseDTO {
  refreshToken: string;
  accessToken: string;
  user: UserResponseDTO;
}

export type SignupRequestDto = z.infer<typeof signupSchema>;

export interface UserResponseDTO {
  id: string;
  userName: string;
  email: string;
  about?: string;
  role: UserRole;
  displayName?: string;
  profileImage?: string;
}

export function mapUserToResponseDTO(user: IUser): UserResponseDTO {
  return {
    id: user._id?.toString?.() ?? '',
    userName: user.userName,
    email: user.email,
    about: user.about,
    role: user.role,
    displayName: user.displayName,
    profileImage: user.profileImage,
  };
}
