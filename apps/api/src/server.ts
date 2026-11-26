import 'dotenv/config';
import { createApp } from './app.js';
import { env } from './config/env.js';

const app = createApp();

app.listen(env.API_PORT, '127.0.0.1', () => {
  console.log(`[annya-api] listening on http://127.0.0.1:${env.API_PORT} (${env.NODE_ENV})`);
});
