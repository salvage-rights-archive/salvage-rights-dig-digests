# Salvage Rights: Dig Digests

Fan-made BattleTech material, dug out of old and dead fan sites and kept here so it is not lost. The
[Salvage Rights](https://salvage-rights-archive.github.io/salvage-rights/) app reads it: when you open an armory, an
author's bay, a site or a record sheet there, the app fetches that one file from here. When you are done, it asks
whether you want to keep a copy on your device.

The units in `official/` are published designs; nothing else here is official BattleTech material, and the project itself is unofficial.

## What is here

| Folder | What one file holds |
| --- | --- |
| `armory/` | One player's armory from the old Solaris7 site: the list of its designs, and the sheets of those that were rebuilt |
| `sheet/` | One rebuilt Solaris7 design that belongs to no saved armory |
| `bay/` | One Solaris7 author's works, with links to the originals |
| `lead/` | The titles of the works found on one other fan site |
| `site/` | One site or maker in its own words |
| `official/` | The unit files of up to 60 official units that mordel.net does not have (.mtf or .blk text by Master Unit List number): written by us from the page of the book that its line in `list/ready-made-*` gives, or else from MegaMek Data |
| `model/` | Printable 3D models (STL, each in a zip) of fan units, made by the team; not digests, so `index.json` leaves them out. `sizes.json` there lists their sizes |
| `list/` | Lists from the old Solaris7 site; star systems made or settled by fans; the star map they are shown on; and the titles of every lead in one file, made by `check.mjs --write` for the search of the app's list of sites. `ready-made-*` lists every official unit of one kind, with the figures the app's filters go by; `official/` and these are written by the app's `docs/ready-made-units/build.mjs` |

`index.json` lists every file with its title and size.

## Whose work this is

The designs, stories and rules belong to the people who made them. Each entry names its author as the old site did;
people who seem to have signed with their full name are shown by their initials. See [NOTICE.md](NOTICE.md).

Is something here yours? You can ask us to change your name, correct an entry or take your work down:
[open a request](https://github.com/salvage-rights-archive/salvage-rights/issues/new?template=rights.yml).

## The files

Every file but the models is one line of JSON:

```json
{ "format": 1, "id": "armory/new-818", "title": "Quantum-Tech Industries", "data": {} }
```

- `id` is the file's path without `.json`.
- `data` depends on the folder. The app's source code describes each shape.
- Copies of the app stay in use for a long time, so do not rename or remove a file, or change the shape of its
  `data`, unless the app can do without the old one. A new shape needs a new `format` number.

After a change, run `node check.mjs --write`. It checks every file and rebuilds `index.json` and `model/sizes.json`.
