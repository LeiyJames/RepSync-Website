# RepSync-Website

Showcase website for the **RepSync Mobile App** — highlighting features, gym pass pricing, and direct Android `.apk` download with step-by-step installation instructions.

## Local Development

```bash
npm install
npm run dev
```

Opens at `http://localhost:3001`.

## Production Build

```bash
npm run build
npm run preview
```

## Android APK Asset

Place or update the release APK at `public/downloads/RepSync.apk` (or set `VITE_APK_DOWNLOAD_URL` in `.env` to point to a hosted APK URL).
