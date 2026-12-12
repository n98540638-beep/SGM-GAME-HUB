# 💜⚡ SGM GAME HUB v6.0

> **Made by Purpleguy** • SGM Universe  
> Cyber-themed Progressive Web App (PWA) & APK/Tool Hub with offline support, EN/TR localization, dynamic themes, and secret vault mechanics.

---

## ✨ Key Features (v6.0)

* **🌐 EN / TR Localization with Persistence:** Defaults to **English (`en`)** on first launch and remembers the user's selected language (`en` / `tr`) via `localStorage` across sessions.
* **🎨 10 Dynamic Themes:** Switch between 10 cyber and neon color palettes (*Purpleguy Purple*, *Cyber Blue*, *Matrix Green*, *Crimson Apocalypse*, *Golden Amber*, *Neon Pink*, *Ocean Cyan*, *Lava Orange*, *Frost White*, and *Emerald Night*).
* **📡 Live Hub Radar:** Real-time online/offline status indicator, package/popular/download counters, quick list clearing, and sorting modes (**Popular on Top**, **A → Z**, **Z → A**, **Newest First**).
* **🔐 Secret Vault & Hidden Patch System:** Includes a lockable **Secret Vault** panel and hidden patch triggers while keeping restricted/faulty entries clearly marked as **OUT OF ORDER**.
* **🃏 Enhanced Package Cards:** One-click APK file name copy, direct download link copy, **My Downloads** bookmarking, and setup/usage tips.
* **⚡ SGM Ecosystem & Mods Panels:** Quick navigation to SGM collections, tools, and external modding pages (*CurseForge* & *Rscripts*).
* **🌐 Default Browser Launch:** External links open in new tabs or trigger the system's default browser when running in standalone/PWA mode.
* **🎵 Elevator Jam Audio & Background Handling:** Built-in background track (`DOORS Roblox OST- Elevator Jam.mp3`) with `%0–%100` volume slider, mute toggle, unlock on user interaction, and automatic pause/resume when sent to background.
* **📴 Offline Ready (PWA):** Cached core files via `manifest.json` and `sw.js` (`sgm-game-hub-v6-0-cache`).

---
🚀 Usage & Deployment
1. Place index.html, manifest.json, sw.js, and DOORS Roblox OST- Elevator Jam.mp3 in the same root directory.
2. Serve over HTTPS or deploy via GitHub Pages, Vercel, or Netlify so the Service Worker (sw.js) and PWA features register properly.
3. Click SGM or use the search bar to explore visible cards, filters, and vault panels.
🔖 Changelog Highlights
v6.0: Added Secret Vault panel, SGM Ecosystem shortcuts, sorting selector, download link copy button, default browser launch helper, and background audio pause/resume handling.
v5.0: Added persistent EN/TR language switching, OUT OF ORDER status cards, ZArchiver (v1.0.10), and hidden patch support.
v4.5: Added Live Hub Radar, popular pinning, download tracking, 10 themes, and offline PWA caching.

---
## 📂 Project Structure

```text
├── index.html
├── manifest.json
├── sw.js
└── DOORS Roblox OST- Elevator Jam.mp3
```