import { z } from 'zod';
import { loginSchema } from '@/schemas';

export type LoginRequestDto = z.infer<typeof loginSchema>;

export interface LoginResponseDTO {
  refreshToken: string;
  accessToken: string;
}
