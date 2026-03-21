import { eq } from 'drizzle-orm';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

import type { User, Users } from '@monorepo/core/application/users';

import { usersTable } from '../../../sources/postgresql/schema';
import { createPgDatabase } from '../../../sources/postgresql/db';

export class UsersPgDataSource implements Users {
  #db: NodePgDatabase;

  static withDbUrl(url: string) {
    return new this(createPgDatabase(url));
  }

  constructor(db: NodePgDatabase) {
    this.#db = db;
  }

  async iterate() {
    const selection = await this.#db
      .select({ id: usersTable.id })
      .from(usersTable);
    return selection.map(({ id }) => new UserPg(this.#db, id));
  }

  async add(name: string) {
    const [user] = await this.#db.insert(usersTable).values({ name }).returning({ id: usersTable.id });
    if (!user) {
      // TODO: make custom error
      throw new Error('Failed to add user');
    }
    // TODO: think mb use id as BigInt
    return new UserPg(this.#db, user.id);
  }
}

export class UserPg implements User {
  #db: NodePgDatabase;
  #id: number;

  constructor(db: NodePgDatabase, id: number) {
    this.#db = db;
    this.#id = id;
  }

  async id() {
    return this.#id;
  }

  // TODO: how to deal situation when user was removed in time UserSqlite instance still exists?
  async name() {
    const selection = await this.#db
      .select({ name: usersTable.name })
      .from(usersTable)
      .where(eq(usersTable.id, this.#id))
      .limit(1);
    // TODO: handle case with empty selection (e.g. when user was removed)
    return selection[0]!.name;
  }
}
