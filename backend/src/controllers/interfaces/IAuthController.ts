/* eslint-disable no-unused-vars */
import { Request, Response } from 'express';

export interface IAuthController {
  login(req: Request, res: Response): Promise<void>;
  signup(req: Request, res: Response): Promise<void>;
  fetchMe(req: Request, res: Response): Promise<void>;
  logout(req: Request, res: Response): Promise<void>;
}
