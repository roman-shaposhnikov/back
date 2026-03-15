import type { LibSQLDatabase } from 'drizzle-orm/libsql';

import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';

export function createSqliteDatabase(url: string): LibSQLDatabase {
  const client = createClient({ url });
  const db = drizzle({ client });
  return db
}
