import express from 'express';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535.');
}

const app = express();
app.disable('x-powered-by');
app.use((_request, response, next) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.setHeader('X-Robots-Tag', 'noindex, nofollow');
  next();
});
app.get('/api/health', (_request, response) => response.json({ status: 'ok', stage: 'design-preview' }));
app.get('/forge_background.html', (_request, response) => {
  response.sendFile(path.join(root, 'forge_background.html'));
});

let vite;
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(root, 'dist'), { index: false }));
  app.get('/', (_request, response) => response.sendFile(path.join(root, 'dist/index.html')));
} else {
  const { createServer } = await import('vite');
  vite = await createServer({ server: { middlewareMode: true }, appType: 'spa' });
  app.use(vite.middlewares);
}

app.use((_request, response) => response.status(404).type('text').send('Page not found.'));
app.use((error, _request, response, _next) => {
  console.error('[server]', error);
  if (response.headersSent) return _next(error);
  response.status(500).type('text').send('Unable to serve this page. Please try again.');
});

const host = process.env.HOST ?? (process.env.NODE_ENV === 'production' ? '0.0.0.0' : '127.0.0.1');
const server = app.listen(port, host, () => {
  console.log(`NTXBA design preview listening on ${host}:${port}`);
});
server.on('error', (error) => {
  console.error('[server] Unable to start:', error);
  process.exitCode = 1;
});
let closing = false;
async function shutdown() {
  if (closing) return;
  closing = true;
  await vite?.close();
  server.close((error) => {
    if (error) console.error('[server] Shutdown failed:', error);
    process.exitCode = error ? 1 : 0;
  });
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
