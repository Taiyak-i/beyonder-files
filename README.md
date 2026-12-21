# Beyonder File

An offline character sheet for a d20 tabletop game set in the world of *Lord of the Mysteries*. It covers all 22 Beyonder pathways from Sequence 9 to Sequence 0, with abilities, potion formulas, Sanity, reputation and more.

It runs entirely in the browser. There's nothing to install, no account, and no internet connection needed.

![The Beyonder File character sheet](docs/screenshot.png)

## Features

- **Character roster:** keep as many characters as you like and switch between them.
- **22 pathways, Sequences 10 to 0:** pick a pathway and climb the Sequence ladder. Max HP, Spirituality, proficiency and actions per turn update automatically.
- **Beyonder abilities:** 1,500+ abilities, each with its action, SP cost, duration and a game-ready description. Powers that grow stronger are grouped separately and say which Sequence they came from.
- **Potion formulas:** reveal formulas as your character finds them, then tick off ingredients and rituals.
- **Core d20 tracking:**
  - ability modifiers (Strength, Dexterity, Constitution, Mind, Social, Magic) with a skill check roller;
  - saves, conditions, death saves and exhaustion;
  - armor and AC, attacks;
  - hit points with resistances, immunities and vulnerabilities;
  - short and long rests.
- **Sanity and Digestion** meters, with a one-word state for every 10 points of Sanity.
- **Organizations** with a −100 to +100 reputation track.
- **Inventory:** items, Sealed Artifacts and money, plus a dice roller and notes.
- **Layout:** cards can be collapsed and reordered, and the layout is remembered.
- **Printing:** print the sheet or save it as a PDF.

## Getting started

1. Download the project: click **Code → Download ZIP** on GitHub and unzip it, or clone it with `git clone`.
2. Open `index.html` in your browser.

That's it. Everything runs from the files on your computer.

## Saving your characters

Characters are saved automatically in your browser's local storage. That storage belongs to one browser on one computer, so for a safer, portable copy:

- **Chrome, Edge and other Chromium browsers:** click **Choose Folder** and pick a folder, such as a `characters` folder next to `index.html`. Every change is then also saved there as a file.
- **Firefox and Safari:** these can't write straight into a folder. Use **Save File** on a character sheet to save a copy, and **Open Characters Folder** to load every character file from a folder. To load a single character file, use **Import** on the character list.

Saved character files are listed in `.gitignore`, so they won't be uploaded if you keep them inside this project folder.

## Updating

To update to a newer version, replace `index.html` and the `assets` folder. Leave your `characters` folder alone, and your characters will carry over.

## Hosting it online (optional)

The sheet works as a static site, so you can put it on **GitHub Pages**:

1. Push this repository to GitHub.
2. Go to **Settings → Pages**, set **Source** to *Deploy from a branch*, and choose the `main` branch and the `/ (root)` folder.
3. After a minute the sheet is live at `https://<your-username>.github.io/<repository-name>/`.

Characters on the hosted version are still saved in each visitor's own browser. Nothing is sent to a server.

## Project structure

```
index.html              The app (open this)
assets/
  css/style.css         All styling
  js/app.js             Startup and page routing
  js/store.js           Saving, loading and upgrading character data
  js/folder.js          Saving to a folder on disk
  js/layout.js          Collapsible, reorderable cards
  js/roster.js          The character list
  js/sheet.js           The character sheet
  js/pathways.js        Pathways, Sequence names, levels, hit dice and armor
  js/abilities.js       Beyonder abilities (generated, see below)
  js/formulas.js        Potion formulas and Advancement rituals
  js/names.js           Names for the random name button
tools/
  build-abilities.js    Builds assets/js/abilities.js
  abilities/*.js        Ability source files, one per pathway
  origin-map.js         Links each stronger power to its original power
docs/
  game-rules.md         The d20 rules behind the sheet and its abilities
```

## Editing the game data

- **Pathways, Sequence names, hit dice, armor:** edit `assets/js/pathways.js`.
- **Potion formulas:** edit `assets/js/formulas.js`.
- **Random names:** edit the list in `assets/js/names.js`.
- **Abilities:** don't edit `assets/js/abilities.js` directly. Edit the pathway's file in `tools/abilities/`, then rebuild it with [Node.js](https://nodejs.org/):

  ```
  node tools/build-abilities.js
  ```

  When an upgrade has a different name from the power it strengthens, add a line to `tools/origin-map.js` so the sheet can show where it came from.

The rules the abilities are balanced around (DCs, SP costs, damage dice, ranges) are in [docs/game-rules.md](docs/game-rules.md).

## Credits

- *Lord of the Mysteries* is a novel by **Cuttlefish That Loves Diving** (爱潜水的乌贼). This is an unofficial fan project, not affiliated with or endorsed by the author or publisher. All setting names belong to their owners.
- Pathway, Sequence, ability and potion formula information comes from the [Lord of the Mysteries Wiki](https://lordofthemysteries.fandom.com/wiki/Pathways) on Fandom. Ability descriptions are rewritten summaries with added game rules. Wiki content is available under [CC BY-SA](https://www.fandom.com/licensing).
