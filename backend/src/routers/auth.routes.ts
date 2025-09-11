import { loginComposer } from '@/composers/loginConposer';
import { Router } from 'express';
import asyncHandler from 'express-async-handler';

/**
 * Router for handling auth-related routes.
 */
const authRouter = Router();

const controller = loginComposer();

authRouter.post('/login', asyncHandler(controller.login.bind(controller)));
export { authRouter };
