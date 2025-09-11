import { ZodSchema } from 'zod';
import { Request } from 'express';
import { sharedErrorMessages } from '@/constants';

interface ValidationSuccess<T> {
  success: true;
  data: T;
}

interface ValidationFailure {
  success: false;
  message: string;
}

export type ValidationResult<T> = ValidationSuccess<T> | ValidationFailure;

export function validateRequest<T>(schema: ZodSchema<T>, req: Request): ValidationResult<T> {
  const parsed = schema.safeParse(req.body);

  if (!parsed.success) {
    const firstError = parsed.error.issues[0]?.message || sharedErrorMessages.VALIDATION_FAILED;
    return { success: false, message: firstError };
  }

  return { success: true, data: parsed.data };
}
