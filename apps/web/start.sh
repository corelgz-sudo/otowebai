#!/usr/bin/env bash
set -e
export NVM_DIR="/home/otowebai/.nvm"; . "/home/otowebai/.nvm/nvm.sh"
cd /srv/apps/otowebai/apps/web
export HOST=127.0.0.1 PORT=3000 NODE_ENV=production
exec pnpm start
"SH"
chmod +x /srv/apps/otowebai/apps/web/start.sh

# build & start
pnpm -s build
pm2 delete otowebai || true
pm2 start /srv/apps/otowebai/apps/web/start.sh --name otowebai
pm2 save
pm2 describe otowebai
