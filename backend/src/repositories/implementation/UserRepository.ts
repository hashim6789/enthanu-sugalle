import { BaseRepository } from './BaseRepository';
import { Model } from 'mongoose';
import { IUserRepository } from '../interfaces';
import { IUser } from '@/models';

export class UserRepository extends BaseRepository<IUser> implements IUserRepository {
  constructor(model: Model<IUser>) {
    super(model);
  }
}
