// PM2 ecosystem file. Copy to ecosystem.config.js and start with:
//   pm2 start ecosystem.config.js
//
// Settings (APP_PASS, SESSION_SECRET, PORT...) are read from .env next to this
// file, if there is one (see env_sample); no dotenv package is needed. After
// changing .env, apply it with:
//   pm2 reload ecosystem.config.js --update-env
//
// Cluster mode is supported with any number of instances: sessions, data
// files and the query log are shared through the data directory, and
// Update & Restart reloads every instance one at a time.
const fs = require('fs');
const path = require('path');
const { parseEnv } = require('util'); // Node 20.12+

const envFile = path.join(__dirname, '.env');
const dotEnv = fs.existsSync(envFile) ? parseEnv(fs.readFileSync(envFile, 'utf8')) : {};

module.exports = {
  apps: [{
    name: 'dbConsole',
    cwd: __dirname,
    script: 'server.js',
    instances: 1,             // or e.g. 2, 4, 'max' (one per CPU core)
    exec_mode: 'cluster',
    // Off: the app writes its data and sessions inside this folder, so watching would restart it constantly.
    // Code updates go through Update & Restart or `pm2 reload`.
    watch: false,
    max_memory_restart: '1024M',
    // Zero-downtime reloads: PM2 waits for the new instance to report it is
    // listening before stopping the old one, and gives in-flight requests
    // time to finish on shutdown.
    wait_ready: true,
    listen_timeout: 10000,
    kill_timeout: 5000,
    env: {
      NODE_ENV: 'production',
      ...dotEnv
    }
  }]
};
