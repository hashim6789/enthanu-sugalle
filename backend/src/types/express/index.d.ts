import { UserRole } from '@/types';

declare global {
  namespace Express {
    interface Request {
      user?: {
        email: string;
        role: UserRole;
      };
    }
  }
}

export {};
