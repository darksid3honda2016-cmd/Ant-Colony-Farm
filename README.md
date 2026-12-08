# Ant Farm Simulator

Build, grow and explore a living ant colony, and learn real ant biology while you play.

**Play now:** https://darksid3honda2016-cmd.github.io/Ant-Colony-Farm/

Works in any modern browser on phone, tablet or computer. On iPhone or Android, use **Share → Add to Home Screen** to install it as an app that also works offline.

## Features

- **12 real species:** black garden, black carpenter, red imported fire, leafcutter, red harvester, big-headed, acrobat, pavement, honeypot, army, weaver and bullet ants, each with its own biology and balance.
- **Living tank:** dig tunnels, paint nurseries, pantries, fungus gardens, vents and barracks, and watch ants excavate, forage, raise brood and defend the nest.
- **Realistic scenery:** GPU-animated plants and waterfalls, day and night, seasons, weather, rain, droughts, floods and mold.
- **Critters and threats:** Zodarion and wolf spiders, rival colony raids, butterflies, a dragonfly and fireflies.
- **Learn as you play:** about 150 real facts pop up as your colony grows. Collect them in the Species Journal, tap any ant to inspect it, take quizzes and unlock field guides.
- **Goals:** Manual and Auto milestone sets for every species, 25+ missions, daily and weekly challenges, play streaks, colony scores and Research points.
- **Unlocks:** species, tank themes, ant colours, crown styles and tank decorations.
- **Options:** Easy / Normal / Hard / Sandbox, text size, colour-blind palette, battery saver, sound and music controls, and phone landscape layout.
- **Save backups:** export a save code and import it on another device.

## How to play

1. Pick a species and a tank.
2. Open **Colony Tools**, choose **Dig** and drag across the soil to mark tunnels.
3. Paint a **Nursery** in a dug chamber so the queen lays eggs there.
4. Keep sugar, protein and moisture up with **Colony Care & Resources**.
5. Turn **Autonomy** off in the first in-game minute to play Manual mode and earn Manual badges, or leave it on for the Auto set.
6. Switch to **Pan** and tap an ant to inspect it.

A quick-start tutorial runs the first time you play. Replay it from **Settings**.

## PC Edition (Windows)

A desktop version runs the same game fully offline in its own window (F11 for full screen).

- **Installer:** `Ant Farm Simulator Setup 1.0.0.exe` adds Desktop and Start Menu shortcuts.
- **Portable:** `Ant Farm Simulator 1.0.0 Portable.exe` runs without installing.

The installers are too large for the repository, so build them from `pc-edition/`:

```bash
cd pc-edition
npm install
npm run dist
```

The finished files appear in `pc-edition/dist/`. Windows may warn on first launch because the app is not code-signed: choose **More info → Run anyway**.

## Files

| File | Purpose |
|---|---|
| `index.html` | The complete game in one file |
| `manifest.webmanifest`, `sw.js` | Home-screen install and offline play |
| `icon-*.png`, `apple-touch-icon.png` | App icons |
| `pc-edition/` | Windows desktop edition source (Electron) |

## Credits

- Game design and artwork direction: the Ant Farm Simulator creator. Queen, spider, egg, larva and pupa artwork supplied by the creator.
- Built with Claude (Anthropic) as programming assistant.
- Ant biology: AntWiki species pages (antwiki.org); Hölldobler & Wilson, *The Ants* (1990); Deborah M. Gordon's harvester ant research. Game numbers are simplified.
- three.js r128 (MIT licence). All music and sound effects are generated live in the browser.
