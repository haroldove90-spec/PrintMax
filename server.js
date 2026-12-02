import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

process.env.NODE_ENV = 'production';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compiledServerPath = path.join(__dirname, 'dist-server', 'server.mjs');

if (fs.existsSync(compiledServerPath)) {
  import('./dist-server/server.mjs').catch((err) => {
    console.error('Failed to start compiled LUMESA server:', err);
    process.exit(1);
  });
} else {
  import('tsx/esm/api')
    .then(({ register }) => {
      register();
      return import('./server.ts');
    })
    .catch((err) => {
      console.error('Failed to start LUMESA server:', err);
      process.exit(1);
    });
}
