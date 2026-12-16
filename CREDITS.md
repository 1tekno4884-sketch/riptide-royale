# Riptide Royale: asset credits

Riptide Royale is an original game. No asset comes from any other game. All 3D models, textures and skies below are
**CC0 (public domain)** unless marked otherwise. The UI icons are **CC BY 3.0** and the UI font is **SIL OFL 1.1**.
Everything not listed (map layout, procedural buildings/props, shaders, sounds, gameplay, UI layout) is made in code for this game.

## 3D models: Quaternius (https://quaternius.com), CC0 1.0

| Used for | Pack / model | Source |
|---|---|---|
| Player bodies (male/female suit), hairstyles | Universal Base Characters [Standard] | https://quaternius.com / https://quaternius.itch.io |
| All character animations (idle, walk, jog, sprint, crouch, jump, swim, drive, shoot, reload, throw, dance, death...) | Universal Animation Library + Universal Animation Library 2 [Standard] | https://quaternius.itch.io |
| City buildings, walls, windows, doors, floors, cornices, props | Downtown City MegaKit [Standard] | https://quaternius.itch.io |
| Sci-fi columns, computers, panels | Modular SciFi MegaKit [Standard] | https://quaternius.itch.io |
| Crates, chests, ammo boxes, furniture, med kits, dishes | Sci-Fi Essentials Kit [Standard] | https://quaternius.itch.io |
| Trees, rocks, bushes, grass, flowers, ferns, mushrooms | Stylized Nature MegaKit [Standard] | https://quaternius.itch.io |

Single models from Poly Pizza (https://poly.pizza), all by Quaternius, CC0 1.0:

| File | Model | Poly Pizza id |
|---|---|---|
| guns: shotgun | Shotgun | TyWl27dUz6 |
| guns: shotgun2 | Shotgun Short Stock | MHv3uOV6ja |
| guns: rocket | Rocket Launcher | GCqUvqleqN |
| guns: gl | Scifi Grenade Launcher | r10Gkf9yDs |
| guns: raygun | Ray Gun | DIcib0mihf |
| guns: ar_scifi | Scifi AR | MJmAjTeT9h |
| guns: ar_scifi2 | Scifi Assault Rifle | RGtBoJNn3N |
| guns: smg_scifi | Scifi Smg | NHYaHnTNIM |
| guns: sniper_scifi | Scifi Sniper | VU7QiZYae0 |
| guns: pistol_scifi | Scifi Pistol | U0Q1BrKL1y |
| guns: grenade_scifi | Grenade | uooNRUiCa9 |
| vehicles: sportscar / sportscar2 | Sports Car | 1mkmFkAz5v / OyqKvX9xNh |
| vehicles: rover / roundrover | Rover / Round Rover | WRd1piJOfh / ejdkcNgMpr |

The remaining weapon models (revolver, rifle, plain sniper, mine, grenade, pistol) come from the Quaternius Sci-Fi Essentials Kit (CC0).

## Textures: ambientCG (https://ambientcg.com), CC0 1.0

Grass001, Grass004, Ground037, Ground048, Ground054, Ground068, Rock030, Rock035, Snow006, PavingStones130, Asphalt026B, Gravel022
(terrain splat layers, roads, plazas; downscaled to WebP).

Older textures in `public/tex/*.jpg` (build pieces): Poly Haven (https://polyhaven.com), CC0: Aerial Grass Rock, Aerial Beach 01,
Rock Face, Blue Metal Plate, Concrete Floor 02, Metal Plate, Wood Planks.

## Skies / lighting: Poly Haven (https://polyhaven.com), CC0

- "Kloofendal 48d Partly Cloudy (Pure Sky)" by Greg Zaal: `env/sky_1k.hdr` (lighting) and `env/sky_bg.jpg` (background)
- "Qwantani Dusk 2 (Pure Sky)" by Greg Zaal: kept in assets-src for a future night mode

## UI: font and icons

Assets used by the menus and in-game HUD (`client/ui.ts`, `client/hud.ts`, `client/icons.ts`, `public/style.css`).

## Font

**Exo 2** by Natanael Gama and The Exo 2 Project Authors — https://fonts.google.com/specimen/Exo+2 (source: https://github.com/googlefonts/Exo-2.0).
Licensed under the SIL Open Font License, Version 1.1 (full text in `public/fonts/OFL.txt`).
Self-hosted as Latin-subset WOFF2 files: `public/fonts/exo2-latin.woff2` (upright, weights 400–800) and `public/fonts/exo2-italic-latin.woff2` (italic, weights 700–900).

## Icons

Icons from **game-icons.net** (https://game-icons.net, repository https://github.com/game-icons/icons), licensed under
Creative Commons Attribution 3.0 Unported (CC BY 3.0, https://creativecommons.org/licenses/by/3.0/).
Changes made: the black background square was removed, the paths are filled with the current text colour,
some guns were rotated 45° to lie horizontally, and each icon's view box was cropped to its artwork. The path data is
embedded in `client/icons.ts` (key in the first column).

| Key in `client/icons.ts` | Icon | Author | Source |
|---|---|---|---|
| `pistol` | Pistol Gun | John Colburn | https://game-icons.net/1x1/john-colburn/pistol-gun.html |
| `revolver` | Revolver | Delapouite | https://game-icons.net/1x1/delapouite/revolver.html |
| `smg` | Spectre M4 | Skoll | https://game-icons.net/1x1/skoll/spectre-m4.html |
| `swarm` | Tec 9 | Skoll | https://game-icons.net/1x1/skoll/tec-9.html |
| `ar` | Famas | Skoll | https://game-icons.net/1x1/skoll/famas.html |
| `burst` | Steyr Aug | Skoll | https://game-icons.net/1x1/skoll/steyr-aug.html |
| `heavyar` | Ak47 | Skoll | https://game-icons.net/1x1/skoll/ak47.html |
| `shotgun` | Sawed Off Shotgun | Delapouite | https://game-icons.net/1x1/delapouite/sawed-off-shotgun.html |
| `tacshot` | Winchester Rifle | Skoll | https://game-icons.net/1x1/skoll/winchester-rifle.html |
| `sniper` | Lee Enfield | Skoll | https://game-icons.net/1x1/skoll/lee-enfield.html |
| `marksman` | Fn Fal | Skoll | https://game-icons.net/1x1/skoll/fn-fal.html |
| `launcher` | Rocket | Lorc | https://game-icons.net/1x1/lorc/rocket.html |
| `mortar` | Mortar | Delapouite | https://game-icons.net/1x1/delapouite/mortar.html |
| `grenade` | Grenade | Lorc | https://game-icons.net/1x1/lorc/grenade.html |
| `sticky` | Land Mine | Lorc | https://game-icons.net/1x1/lorc/land-mine.html |
| `geyser` | Bouncing Spring | Delapouite | https://game-icons.net/1x1/delapouite/bouncing-spring.html |
| `inkcloud` | Smoke Bomb | DarkZaitzev | https://game-icons.net/1x1/darkzaitzev/smoke-bomb.html |
| `kelp` | Bandage Roll | Lorc | https://game-icons.net/1x1/lorc/bandage-roll.html |
| `coral` | First Aid Kit | Delapouite | https://game-icons.net/1x1/delapouite/first-aid-kit.html |
| `shell` | Standing Potion | Lorc | https://game-icons.net/1x1/lorc/standing-potion.html |
| `pearl` | Battery Pack | Sbed | https://game-icons.net/1x1/sbed/battery-pack.html |
| `fizz` | Syringe | Lorc | https://game-icons.net/1x1/lorc/syringe.html |
| `urchin` | Sea Urchin | Delapouite | https://game-icons.net/1x1/delapouite/sea-urchin.html |
| `pick` | War Pick | Delapouite | https://game-icons.net/1x1/delapouite/war-pick.html |
| `mat0` | Wood Pile | Delapouite | https://game-icons.net/1x1/delapouite/wood-pile.html |
| `mat1` | Stone Block | Lorc | https://game-icons.net/1x1/lorc/stone-block.html |
| `mat2` | Metal Bar | Lorc | https://game-icons.net/1x1/lorc/metal-bar.html |
| `skull` | Death Skull | Sbed | https://game-icons.net/1x1/sbed/death-skull.html |
| `crosshair` | Crosshair | Delapouite | https://game-icons.net/1x1/delapouite/crosshair.html |
| `person` | Person | Delapouite | https://game-icons.net/1x1/delapouite/person.html |
| `vortex` | Vortex | Lorc | https://game-icons.net/1x1/lorc/vortex.html |
| `stopwatch` | Stopwatch | Lorc | https://game-icons.net/1x1/lorc/stopwatch.html |
| `parachute` | Parachute | Lorc | https://game-icons.net/1x1/lorc/parachute.html |
| `trophy` | Trophy | Lorc | https://game-icons.net/1x1/lorc/trophy.html |
| `lock` | Plain Padlock | Delapouite | https://game-icons.net/1x1/delapouite/plain-padlock.html |
| `cog` | Cog | Lorc | https://game-icons.net/1x1/lorc/cog.html |
| `party` | Meeple Group | Delapouite | https://game-icons.net/1x1/delapouite/meeple-group.html |
| `shirt` | T Shirt | Delapouite | https://game-icons.net/1x1/delapouite/t-shirt.html |
| `controller` | Console Controller | Skoll | https://game-icons.net/1x1/skoll/console-controller.html |
| `mic` | Microphone | Delapouite | https://game-icons.net/1x1/delapouite/microphone.html |
| `talk` | Talk | Skoll | https://game-icons.net/1x1/skoll/talk.html |
| `shield` | Energy Shield | Lorc | https://game-icons.net/1x1/lorc/energy-shield.html |
| `ammo` | Ammo Box | Sbed | https://game-icons.net/1x1/sbed/ammo-box.html |
| `bullet` | Rifle | Sbed | https://game-icons.net/1x1/sbed/rifle.html |
| `chest` | Chest | Delapouite | https://game-icons.net/1x1/delapouite/chest.html |
| `podium` | Podium Winner | Delapouite | https://game-icons.net/1x1/delapouite/podium-winner.html |

## Original art (no attribution needed)

The Riptide emblem and wordmark (`emblem()` / `wordmark()` in `client/ui.ts`), the outfit illustrations on locker cards
(`figure()` in `client/ui.ts`), the build-piece icons (`b_w`, `b_f`, `b_r`, `b_c`) and the health/shield icons (`hp`, `sh`)
in `client/icons.ts` were made for Riptide Royale by Undertow Studio.


## Libraries

three.js (MIT), Trystero (MIT, P2P WebRTC signalling), meshoptimizer decoder (MIT), esbuild (MIT, build only),
glTF-Transform + sharp (MIT/Apache-2.0, asset build only), wrangler (MIT/Apache-2.0, build/deploy only).
