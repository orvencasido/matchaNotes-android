# MatchaNotes Android

Lightweight, offline-first Android app for **MatchaNotes**, synced with the same Supabase database as the web app.

## Features
- **Offline-First Sync**: Create, edit, reorder, and delete notes, to-dos, courses, and encrypted vault items offline. Changes are stored locally in IndexedDB and automatically synced to Supabase when connectivity returns.
- **Full Feature Parity**: All Notes (card grid + Preview-first Markdown editor), To-Dos, Course Tracker (links, progress bars, curriculum checklist, study notes), Media Gallery, and Encrypted Vault (PBKDF2 + AES-GCM-256).
- **Android Native Polish**: Hardware back-button navigation, warm ceramic status bar, and Capacitor native network/resume sync.

---

## Automatic APK Builds (GitHub Actions)

1. Go to this repository's **Settings → Secrets and variables → Actions → New repository secret**.
2. Add your two Supabase secrets (same values as your web `.env`):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Open the **Actions** tab → **Build Android APK** → click **Run workflow** (or push to `main`).
4. Once complete, download the **`matchaNotes-android-apk`** artifact and install `app-debug.apk` on your Android phone.

---

## Local Development & Android Studio

```bash
cp .env.example .env
# Fill in VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY

npm install
npm run cap:sync
npm run android:open
```
