# Tibia Wheel of Destiny Planner — Monk fork

[![License: LGPL v3](https://img.shields.io/badge/License-LGPL_v3-blue.svg)](https://www.gnu.org/licenses/lgpl-3.0)

> **This is a fork.** The original "Tibia Wheel of Destiny planner" was created by
> **Maciej Sopyło (Kylh)** — original repository: <https://gitlab.com/klhio/tibia-wheel>.
> All credit for the original application goes to the original author.
>
> Fork maintained by **PAULO** — <https://github.com/pauloricardo62/tibia-wheel>.

A small web-app that lets you plan your Wheel of Destiny setups.

## What this fork adds

The upstream project was last updated in **2022**, before the Wheel of Destiny changed and
before the **Monk** vocation was released. This fork brings it up to date:

- ✅ **Monk vocation** — full wheel (dedication, conviction and revelation perks), selectable
  like the other vocations and shareable via URL/client code.
- ✅ **Updated icons** for the current Tibia client (the 2025+ skill-wheel spritesheets, which
  added new perks and the Vessel Resonance modifiers).
- ✅ **Per-vocation layouts mapped from the official tibia.com planner** for all five vocations
  (knight, druid, paladin, sorcerer, monk), including the Vessel Resonance perks.
- ✅ **Character search fixed** — migrated from the discontinued TibiaData **v3** API to **v4**.

The perk names/icons and per-slot layouts were verified against CipSoft's official planner data
(`SkillwheelStringsJsonLibrary.json` / the official Wheel of Destiny planner).

## Using the app

Start by searching for a character, or choosing a vocation and level. The interface works like
in the game — click to select a perk and use the buttons to add or remove points. Right-click a
slice to fill it completely; if it's already full or you have no points left it will be cleared
instead.

You can share your builds using the URL, which updates automatically when you change anything
(the character name is not saved). Character search uses the [TibiaData API](https://tibiadata.com/).

## Running locally

Requires **Node.js 18–20** and a package manager (npm/yarn).

```sh
npm install
npm start        # parcel dev server at http://localhost:1234
```

> **Note about images:** the skill-wheel images are property of CipSoft and are **not** stored in
> this repository. They are extracted from the Tibia client's `graphics_resources.rcc` and placed
> under `assets/skillwheel/`. See `pull.sh` for the original extraction pipeline (it may need
> adjusting for the current client). Without the assets present, the build will fail to resolve the
> image imports.

The perk dataset lives in [`data.yaml`](./data.yaml) and is maintained by hand.

## Credits & license

- Original application and concept: **Maciej Sopyło (Kylh)** — <https://gitlab.com/klhio/tibia-wheel>
- This fork (Monk vocation, current-client data/icons): **PAULO** — <https://github.com/pauloricardo62>
- Tibia and all in-game images are the property of **CipSoft GmbH**. This project is not affiliated
  with CipSoft in any way and claims no copyright over those images.

Free Software under the **GNU LGPL v3** — see <https://www.gnu.org/licenses/lgpl-3.0>.
If you'd like to donate to the original author, you can send TC to `Kylh` in-game.

## TODO (inherited / fork)
- [x] knight / druid / paladin / sorcerer data setup
- [x] **monk data setup (this fork)**
- [x] update icons & layouts to the current client (this fork)
- [x] fix character search (TibiaData v4)
- [x] sharing support
- [ ] fix removing points check to disallow disconnected "islands"
- [ ] improve perk summary UX
- [ ] mobile layout
