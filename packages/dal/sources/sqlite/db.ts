import type { LibSQLDatabase } from 'drizzle-orm/libsql';

import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';

export const createSqliteDatabase = (url: string): LibSQLDatabase => {
  const client = createClient({ url });
  return drizzle({ client });
}
