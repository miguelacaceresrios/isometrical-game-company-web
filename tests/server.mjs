// Sirve la carpeta con las mismas cabeceras que producción (vercel.json),
// para que las pruebas fallen si la política de seguridad bloquea algo.
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const { headers } = JSON.parse(await readFile(join(root, 'vercel.json'), 'utf8'));
const common = Object.fromEntries(headers[0].headers.map(({ key, value }) => [key, value]));
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain',
};

createServer(async (request, response) => {
  const path = normalize(decodeURIComponent(new URL(request.url, 'http://x').pathname));
  const file = path === '/' ? '/index.html' : path;
  try {
    const body = await readFile(join(root, file));
    response.writeHead(200, { ...common, 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    response.end(body);
  } catch {
    response.writeHead(404, { ...common, 'Content-Type': types['.html'] });
    response.end(await readFile(join(root, '404.html')));
  }
}).listen(4173, '127.0.0.1');
