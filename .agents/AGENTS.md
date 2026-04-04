# Project Overview

- **Type**: TypeScript monorepo with npm workspaces
- **Frameworks**: NestJS, Fastify, Pure Node.js HTTP
- **Database**: PostgreSQL & SQLite via Drizzle ORM
- **API Spec**: TypeSpec (`api/main.tsp`)
- **Testing**: Jest (NestJS), Node.js test runner (Fastify)

## Package Structure

```
/back/
├── packages/
│   ├── core/          # Domain/application layer
│   ├── dal/           # Data access layer
│   ├── nest/          # NestJS web server
│   ├── fastify/       # Fastify web server
│   └── pure/          # Pure Node.js web server
├── api/               # TypeSpec API specification
└── config/            # Configuration files
```

## Code Style Guidelines

### Formatting

- **Prettier** is used for code formatting
- **Single quotes** for strings (`'text'` not `"text"`)
- **Trailing commas** everywhere (ES5+)
- **End of line**: auto (handled by ESLint `prettier/prettier`)
- Run `npm run format` in packages/nest before committing

### Linting

- **ESLint** with TypeScript ESLint plugin
- Flat config format (`eslint.config.mjs`)
- Key rules:
  - `@typescript-eslint/no-floating-promises`: warn
  - `@typescript-eslint/no-unsafe-argument`: warn
  - `prettier/prettier`: error
- Run `npm run lint` before committing

### TypeScript Conventions

```typescript
// Use explicit return types for public functions
function addUser(name: string): Promise<User> { ... }

// Use interfaces for object shapes
interface User {
  id(): Promise<number>;
  name(): Promise<string>;
}

// Use type for unions/intersections
type Status = 'active' | 'inactive';

// Use import type for type-only imports
import type { Users } from 'src/application/users';

// Regular imports for values
import { Controller, Get } from '@nestjs/common';
```

### Naming Conventions

| Element | Convention | Example |
|---------|------------|---------|
| Files | kebab-case | `users.controller.ts` |
| Classes | PascalCase | `UsersController` |
| Interfaces | PascalCase | `UsersDataSource` |
| Functions | camelCase | `createPgDatabase()` |
| Variables | camelCase | `userName`, `isActive` |
| Constants | SCREAMING_SNAKE | `MAX_RETRIES` |
| Type parameters | PascalCase | `interface Repo<T>` |

### NestJS Specific

```typescript
// Dependency injection with @Inject decorator
constructor(@Inject('UsersDataSource') private users: Users) {}

// Use async/await, avoid .then() chains
async iterate() {
  const users = await this.users.iterate();
  return users;
}

// Handle floating promises explicitly
void main();  // When intentionally not awaited
```

### Drizzle ORM

```typescript
// Database creation pattern
export const createPgDatabase = (url: string): NodePgDatabase => drizzle(url);

// Entity exports from index files
export { UsersPgDataSource, UserPg } from "./postgresql/UsersPgDataSource"
```

### Error Handling

```typescript
// Use try/catch for async operations
async function safeOperation() {
  try {
    const result = await riskyOperation();
    return result;
  } catch (error) {
    console.error('Operation failed:', error);
    throw error;
  }
}

// Handle promises properly
void asyncOperation();  // If you intentionally ignore the promise
await asyncOperation(); // When you need to wait
```

### Import Organization

1. Node.js built-ins (`node:assert`, `node:fs`)
2. External packages (`@nestjs/common`, `fastify`)
3. Internal packages (`src/application/users`, `../../db`)
4. Type imports (`import type { X }`)

```typescript
import { test } from 'node:test'
import * as assert from 'node:assert'

import { Body, Controller, Get, Inject, Post } from '@nestjs/common';

import type { Users } from 'src/application/users';
```

---

## Notes

- This is a monorepo; always specify the package when running commands
- Use `npm run` in the appropriate package directory
- Environment variables are validated with Zod in `init.ts`
- Docker multi-stage builds support: base, deps, dev, prod
