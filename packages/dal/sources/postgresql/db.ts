import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

import { drizzle } from 'drizzle-orm/node-postgres';

export const createPgDatabase = (url: string): NodePgDatabase => drizzle(url);
