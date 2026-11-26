# Castaway: Crown of the Isles

A first-person JavaScript survival-game prototype set across a tropical archipelago. Search the plane wreck, gather resources, craft a spear and an outrigger, hunt wildlife, and claim the outer isle.

## Play online

Open [`app.html`](./app.html) from a static HTTPS host such as GitHub Pages. The app shell opens the game in `index.html`, offers installation when supported, and registers a service worker. For GitHub Pages, enable Pages in the repository settings and use the published site URL ending in `/app.html`.

The first visit needs an internet connection to download Three.js from jsDelivr. The service worker caches the app shell and game module as they load, enabling subsequent visits offline. Installability and the install prompt depend on browser support; serve over HTTPS (or localhost) and use a supported browser.

## Run locally

From the repository directory, start a local web server:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000/app.html`. Do not launch the PWA entry with a `file://` URL: service workers and ES modules require HTTP(S).

## Controls

- **WASD** — move
- **Mouse** — look around (click the game to recapture the mouse)
- **Shift** — sprint
- **Space** — jump
- **E** — interact with a nearby object
- **C** — open crafting
- **1–5** — select inventory slot
- **Click** — use the selected item; hunt with a spear

## Features

- First-person 3D island, shoreline, distant island silhouettes, plane wreck, and wildlife
- Resource gathering, survival meters, day progression, and simple hunting
- Spear and boat crafting, plus a travel/claim progression loop
- Responsive HUD, in-game crafting menu, installable PWA app shell, and service-worker caching

Art and world geometry are generated from simple 3D primitives. This is a playable prototype that can grow with authored assets, NPCs, expanded islands, saving, and audio.
