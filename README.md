# RepSync-Website

Showcase website for the **RepSync Member App** ([LeiyJames/RepSync-App](https://github.com/LeiyJames/RepSync-App)) — highlighting features, interactive previews, gym pass pricing, and step-by-step pre-store installation instructions for Android APK sideloading and iOS Safari PWA setup.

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

## Optional Environment Variables

Copy `.env.example` to `.env` if you want to override the download or live web app links:

- `VITE_APK_DOWNLOAD_URL` — direct `.apk` download URL (defaults to `https://github.com/LeiyJames/RepSync-App/releases`)
- `VITE_WEB_APP_URL` — hosted Member Web PWA URL (defaults to `https://github.com/LeiyJames/RepSync`)
