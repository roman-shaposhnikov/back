import { Module } from '@nestjs/common';
import { UsersController } from './controllers/users.controller';

import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import { UsersSqliteDataSource } from './dal/users';

const client = createClient({ url: 'file:local.db' });
const db = drizzle({ client });
const users = new UsersSqliteDataSource(db);

@Module({
  imports: [],
  controllers: [UsersController],
  providers: [
    {
      provide: 'UsersDataSource',
      useValue: users,
    },
  ],
})
export class AppModule {}
