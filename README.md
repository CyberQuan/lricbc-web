# LRICBC Website

Website of Little Rock Immanuel Chinese Baptist Church (小石城以馬內利華語浸信會): [www.lricbc.org](https://www.lricbc.org).

Bilingual weekly updates, special events, online worship, photo gallery and Sunday check-in. Built with Next.js, Tailwind CSS and Markdown content, hosted on Google Cloud Run.

## Quick start

Needs Node.js 20.9 or later.

```bash
git clone https://github.com/seldas/lricbc-web.git
cd lricbc-web
npm ci
cp .env.example .env
npm run dev
```

Open http://localhost:3000.

## Documentation

| Guide | For |
|---|---|
| [ONBOARDING.md](./ONBOARDING.md) | New collaborators (Chinese) |
| [CLAUDE.md](./CLAUDE.md) | Claude and other AI tools: project rules and map |
| [docs/setup.md](./docs/setup.md) | Local setup, Google Cloud and Gmail access |
| [docs/weekly-update.md](./docs/weekly-update.md) | Importing bulletin emails and publishing |
| [docs/deployment.md](./docs/deployment.md) | Deploying, settings, logs, rollback |
| [docs/content.md](./docs/content.md) | Events, announcements, gallery, check-in |

This repository is public. Never commit secrets or members' personal information.

Contact: church@lricbc.org
