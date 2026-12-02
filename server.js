'use strict';

const fs = require('node:fs');
const path = require('node:path');

process.env.NODE_ENV = 'production';

const compiledServerPath = path.join(__dirname, 'dist-server', 'server.cjs');

if (fs.existsSync(compiledServerPath)) {
  require(compiledServerPath);
} else {
  // Fallback if Hostinger did not run npm run build before launching server.js
  const { register } = require('tsx/cjs/api');
  register();
  require('./server.ts');
}
