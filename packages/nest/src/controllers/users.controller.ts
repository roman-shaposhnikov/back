import { Body, Controller, Get, Inject, Post } from '@nestjs/common';

import type { Users } from 'src/application/users';

@Controller('users')
export class UsersController {
  constructor(@Inject('UsersDataSource') private users: Users) {}

  @Get()
  async iterate() {
    const users = await this.users.iterate();
    const names = await Promise.all(users.map((u) => u.name()));
    return names;
  }

  @Post()
  async add(@Body() body: { name: string }) {
    await this.users.add(body.name);
  }
}
