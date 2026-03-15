import { FastifyPluginCallback } from "fastify";

import { UsersSqliteDataSource } from "@monorepo/dal/users";

const usersDS = UsersSqliteDataSource.withDbUrl('file:local.db');

export const routes: FastifyPluginCallback = (fastify, opt) => {

  fastify.get('/users', async (req, res) => {
    const users = await usersDS.iterate();
    const names = await Promise.all(users.map((u) => u.name()));
    return names;
  })

  const schema = {
    body: {
      type: 'object',
      required: ['name'],
      properties: {
        name: { type: 'string' },
      },
    },
  } as const;

  fastify.post('/users', { schema }, async (req, res) => {
    await usersDS.add(req.body.name);
  })

}