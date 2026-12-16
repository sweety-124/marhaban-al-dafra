# Marhaban Dhafra

Marhaban Dhafra (مرحباً بالظفرة) is a responsive, bilingual React application for discovering local businesses and services across Al Dhafra.

## Project structure

- `frontend/`: React, TypeScript, Vite, React Router, TanStack Query and Leaflet.
- `backend/`: Express, TypeScript, Zod, JWT authentication and PostgreSQL/Prisma models.

The frontend currently includes clearly labelled fictional demonstration listings. No real business coordinates or partnerships are represented.

## Local setup

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

The API runs at `http://localhost:4000`.

## External APIs

Translation uses MyMemory by default, so no API key is required. Its free anonymous tier allows up to 5,000 characters per day, with a 500-byte limit per request. Setting `MYMEMORY_CONTACT_EMAIL` in the backend environment raises the documented free daily limit to 50,000 characters; this email is sent to MyMemory as contact information. To use Google's Gemini free tier, set `GEMINI_API_KEY` in the backend environment; create a key in [Google AI Studio](https://aistudio.google.com/apikey). Gemini requests are subject to Google's free-tier quotas and data-use terms. Submitted text is sent to the selected provider. To use a keyed LibreTranslate-compatible provider instead, set `TRANSLATION_API_KEY` and optionally `TRANSLATION_API_URL` in the backend environment. The LibreTranslate-compatible provider takes precedence if both provider keys are set. Provider keys are only read by the backend.

Voice input uses the browser's Web Speech API and requires microphone permission. Browser support and audio processing depend on the browser; use a supported browser such as Chrome or Edge.

Currency conversion uses ExchangeRate-API's free open endpoint by default, with daily updates and required attribution shown in the UI. Setting `EXCHANGE_RATE_API_KEY` in the backend environment switches to the keyed endpoint.

## PostgreSQL

Create a PostgreSQL database and set `DATABASE_URL` to its connection string. Prisma migrations require the database to be reachable. Supabase and Neon connection strings are supported.

## Deployment

- Frontend: deploy `frontend/` to Vercel with `VITE_API_URL` set to the public backend URL.
- Backend: deploy `backend/` to Render or Railway, set all backend environment variables, run `npm run db:generate`, `npm run db:migrate`, and `npm start`.
- Use managed PostgreSQL from Supabase or Neon for production.

No public deployment is claimed until a public instance has been created and tested.
