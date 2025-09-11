import { AuthController, IAuthController } from '@/controllers';
import { UserModel } from '@/models';
import { IUserRepository, UserRepository } from '@/repositories';
import { AuthService, IAuthService } from '@/services';

export function loginComposer(): IAuthController {
  const repository: IUserRepository = new UserRepository(UserModel);
  const service: IAuthService = new AuthService(repository);
  const controller: IAuthController = new AuthController(service);
  return controller;
}
