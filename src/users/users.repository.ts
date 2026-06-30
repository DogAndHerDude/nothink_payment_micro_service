import { Inject, Injectable } from '@nestjs/common';
import type { Pool } from 'pg';
import { PG_POOL } from '../database/database.module';
import type { User } from './user.types';
import { findByEmail, save } from './gen/users.queries';

@Injectable()
export class UsersRepository {
  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async findByEmail(email: string): Promise<User | null> {
    const [user] = await findByEmail.run({ email }, this.pool);

    return user ?? null;
  }

  async save(data: Pick<User, 'email' | 'name'>): Promise<User> {
    const [user] = await save.run(
      { email: data.email, name: data.name },
      this.pool,
    );

    return user;
  }
}
