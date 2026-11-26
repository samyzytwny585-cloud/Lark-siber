# Castaway: Crown of the Isles

A touch-first, first-person JavaScript survival game for Android phones. Explore a tropical island, salvage your plane wreck, gather resources, craft tools and an outrigger, hunt wildlife, and sail for the outer isles.

## Play on Android

1. Publish the repository using GitHub Pages (Settings → Pages → deploy from the `main` branch), or any static HTTPS host.
2. Open the published site on your Android phone in Chrome and visit **`/android.html`**.
3. Rotate your phone to landscape, then tap **Start Surviving**. The first launch needs an internet connection to load Three.js. Once loaded, the service worker caches the game for later offline visits.
4. Install it from Chrome's menu → **Install app** / **Add to Home screen**. The installed app launches directly into the Android touch version.

A native APK is not included; this is an installable Progressive Web App (PWA), so no Play Store or Android Studio build is required. HTTPS is required for installation and service workers (localhost also works for development).

## Run locally

From the repository folder run `python -m http.server 8000`, then open `http://localhost:8000/android.html` on a phone on the same Wi-Fi network. For local-network phone testing, use your computer's LAN IP and ensure the firewall allows port 8000. Service-worker installation requires a secure context; use HTTPS for full PWA testing.

## Android touch controls

- **Left thumb joystick** — move
- **Drag the right side** — look around
- **GATHER** — interact with the object in the crosshair
- **USE** — consume selected food or hunt with the spear
- **CRAFT** — open the crafting menu
- **SPRINT** — press and hold
- **JUMP** — tap
- **Inventory slots** — tap to equip

## Game features

- Lightweight first-person 3D island built with Three.js
- Plane wreck, trees, stones, berries, roaming animals, and ocean islands
- Gathering, hunting, hunger/thirst/health/stamina, crafting, and boat travel
- Landscape-oriented touch controls, responsive HUD, PWA manifest, app icon, and offline caching

The game is a playable prototype. Three.js is downloaded from jsDelivr on first play; after a successful load it is cached by the service worker for offline use.
