import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import type { User } from './user.types';
import type { JwtPayload } from '../auth/jwt-payload.interface';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async findOrCreate(payload: JwtPayload): Promise<User> {
    const existing = await this.usersRepository.findByEmail(payload.email);
    if (existing) return existing;
    return this.usersRepository.save({ email: payload.email, name: payload.name });
  }
}
