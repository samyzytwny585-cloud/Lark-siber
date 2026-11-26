# Castaway: Crown of the Isles

A first-person JavaScript survival-game prototype set across a tropical archipelago. Search the plane wreck, gather resources, craft a spear and an outrigger, hunt wildlife, and claim the outer isle.

## Run it

Open `index.html` in a modern browser with an internet connection. The game uses Three.js from jsDelivr as an ES module, so serve it from a local web server if your browser blocks modules from `file://` URLs (for example, `python -m http.server`).

## Controls

- **WASD** — move
- **Mouse** — look around (click the game to recapture the mouse)
- **Shift** — sprint
- **Space** — jump
- **E** — interact with a nearby object
- **C** — open crafting
- **1–5** — select inventory slot
- **Click** — use the selected item; hunt with a spear

## Prototype features

- First-person 3D island, shoreline, distant island silhouettes, plane wreck, and wildlife
- Resource gathering, survival meters, day progression, and simple hunting
- Spear and boat crafting, plus a travel/claim progression loop
- Responsive HUD and in-game crafting menu

This is a browser-playable prototype. Art and world geometry are generated from simple 3D primitives; the project can grow into a richer game with authored assets, NPCs, expanded islands, saving, and audio.
