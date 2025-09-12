import { loginComposer } from '@/composers/loginConposer';
import { authEndpoints } from '@/constants/endpoints';
import { Router } from 'express';
import asyncHandler from 'express-async-handler';

/**
 * Router for handling auth-related routes.
 */
const authRouter = Router();

const controller = loginComposer();

authRouter.post(authEndpoints.LOGIN, asyncHandler(controller.login.bind(controller)));
authRouter.post(authEndpoints.SIGNUP, asyncHandler(controller.signup.bind(controller)));

export { authRouter };
