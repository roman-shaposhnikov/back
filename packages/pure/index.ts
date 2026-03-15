import { createServer } from "node:http"
import { resolve } from "node:path"

import { UsersSqliteDataSource } from "@monorepo/dal/users"

const dbUrl = resolve("local.db")
const usersDS = UsersSqliteDataSource.withDbUrl(`file:${dbUrl}`);

const hostname = '127.0.0.1';
const port = 3000;

const server = createServer(async (req, res) => {
  if (req.url === '/users' && req.method === 'GET') {
    const users = await usersDS.iterate()
    const names = await Promise.all(users.map(u => u.name()))
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(names));
    return;
  }

  if (req.url === '/users' && req.method === 'POST') {
    let body = ""
    req.on('data', (chunk) => {
      body += chunk.toString();
    })

    req.on('end', async () => {
      const data = JSON.parse(body) as { name: string };
      await usersDS.add(data.name)
      res.statusCode = 201;
      res.end();
    })
    return;
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
