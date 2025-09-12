import { cookieConfig } from '@/configs';
import { Response, Request } from 'express';

export function setCookie(res: Response, key: string, token: string, maxAge: number): void {
  res.cookie(key, token, { ...cookieConfig, maxAge });
}

export function clearCookie(res: Response, key: string): void {
  res.clearCookie(key, cookieConfig);
}

export function getCookie(req: Request, key: string): string {
  return req.cookies?.[key];
}
