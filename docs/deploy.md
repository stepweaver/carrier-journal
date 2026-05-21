# Deploy — carrier.stepweaver.dev

Target host: `deploy@nexus.stepweaver.dev`  
App path: `/srv/apps/carrier-journal`  
Port: `3031`

## DNS

```
A record
Name: carrier
Value: <VPS IP>
```

## First deploy

```bash
ssh deploy@nexus.stepweaver.dev
cd /srv/apps
git clone <repo-url> carrier-journal
cd carrier-journal
cp .env.example .env
# Set DATABASE_URL, ADMIN_PIN, PORT=3031
npm install
npm run db:migrate
npm run build
PORT=3031 npm run start
```

## NGINX (example)

Proxy `carrier.stepweaver.dev` → `http://127.0.0.1:3031`.

## systemd (sketch)

```ini
[Service]
WorkingDirectory=/srv/apps/carrier-journal
Environment=PORT=3031
ExecStart=/usr/bin/npm run start
```

Use a persistent `DATABASE_URL` path on the VPS (not `./dev.db` in a temp dir).
