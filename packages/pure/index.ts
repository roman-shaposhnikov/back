import { createServer } from "node:http"

import { Users  } from "@monorepo/dal"

const { UsersPgDataSource } = Users

const usersDS = UsersPgDataSource.withDbUrl(process.env.DB_URL);

const hostname = '0.0.0.0';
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

export const startApp = () => {
  server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
  });
}
