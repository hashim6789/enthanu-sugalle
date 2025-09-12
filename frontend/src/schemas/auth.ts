import * as z from "zod";
import { authMessages as VM } from "@/constants";

export const loginSchema = z.object({
  email: z.string().email(VM.EMAIL_INVALID),
  password: z.string().min(8, VM.PASSWORD_MIN).max(15, VM.PASSWORD_MAX),
});

export const signupSchema = z
  .object({
    userName: z.string().min(2, VM.USERNAME_MIN),
    email: z.string().email(VM.EMAIL_INVALID),
    password: z.string().min(8, VM.PASSWORD_MIN).max(15, VM.PASSWORD_MAX),
    confirmPassword: z
      .string()
      .min(8, VM.CONFIRM_PASSWORD_MIN)
      .max(15, VM.CONFIRM_PASSWORD_MAX),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: VM.CONFIRM_PASSWORD_MISMATCH,
    path: ["confirmPassword"],
  });

export type SignupFormValues = z.infer<typeof signupSchema>;
export type LoginFormValues = z.infer<typeof loginSchema>;
