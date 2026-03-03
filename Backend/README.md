# Match Schedule Backend

Simple Express + MongoDB API.

## Setup

1. Copy `.env.example` to `.env` and set values.
2. Install deps:

```bash
cd Backend
npm install
```

3. Run dev:

```bash
npm run dev
```

## API
- POST /api/auth/register
- POST /api/auth/login
- GET /api/matches
- POST /api/matches (auth)
- PUT /api/matches/:id/stats (auth)

## Seed

```bash
node seed.js
```
