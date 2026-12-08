// Mały serwer do oglądania szkiców w przeglądarce: node szkice/podglad.mjs → http://localhost:4330/
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, normalize } from 'node:path';

const root = new URL('./', import.meta.url);
const types = { '.html': 'text/html; charset=utf-8', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png' };

createServer(async (request, response) => {
  const path = normalize(decodeURIComponent(new URL(request.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  try {
    const body = await readFile(new URL(`.${path === '/' ? '/szkic-a.html' : path}`, root));
    response.writeHead(200, { 'content-type': types[extname(path)] ?? types['.html'], 'cache-control': 'no-store' });
    response.end(body);
  } catch {
    response.writeHead(404).end('Nie ma takiego pliku.');
  }
}).listen(Number(process.env.PORT) || 4330);
