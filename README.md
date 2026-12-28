# Thorp — Time to Have More Fun

> A travel destination picker and bucket list web app built with Next.js, Firebase Firestore/Auth, and Tailwind CSS.

Customized and maintained by **scondlythorp** based on [time-to-have-more-fun](https://github.com/bchiang7/time-to-have-more-fun) by Brittany Chiang (MIT License).

## Attribution & Modifications

- **Original project:** [`bchiang7/time-to-have-more-fun`](https://github.com/bchiang7/time-to-have-more-fun) (author: Brittany Chiang, MIT License)
- **Customizations in this repository:**
  - Rebranded page title and navigation bar to **Thorp — Time to Have More Fun**.
  - Moved hardcoded Firebase project config values into environment variables and updated `.env.example` and `next.config.js`.
  - Added graceful guards when Firebase credentials are not configured so the UI loads without crashing and shows a setup notice.
  - Added Firestore/Auth listener cleanup in React `useEffect` hooks.

## Tech Stack

- [Next.js](https://nextjs.org/) (v9) & React 16
- [Firebase](https://firebase.google.com/) (Firestore & Authentication)
- [Tailwind CSS](https://tailwindcss.com/) (v1)

## Local Setup

1. Copy `.env.example` to `.env` and fill in your Firebase project settings:

   ```bash
   cp .env.example .env
   ```

2. Install dependencies:

   ```bash
   npm install --legacy-peer-deps
   ```

3. Run the development server (on Node.js 17+, webpack 4 requires `--openssl-legacy-provider`):

   ```bash
   NODE_OPTIONS=--openssl-legacy-provider npm run dev
   ```

   On Windows PowerShell:

   ```powershell
   $env:NODE_OPTIONS="--openssl-legacy-provider"; npm run dev
   ```

4. Open `http://localhost:3000` in your browser.

## Notes

- Without Firebase credentials in `.env`, the UI still loads cleanly and displays a configuration banner.
- Never commit `.env` or Firebase credentials.
