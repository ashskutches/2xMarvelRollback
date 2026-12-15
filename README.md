# 2XKO Marvel

A 2v2 mod for Ultimate Marvel vs. Capcom 3 (Steam): two players per team, one character each, 2XKO-style tags,
assists and Last Stand, online with rollback through [Timestone](https://github.com/tilderain/timestone).

## Install

1. Install Timestone in your Marvel folder as usual (only needed for online play).
2. Download [`Marvel2XKO.exe`](https://raw.githubusercontent.com/ashskutches/2xMarvelRollback/main/Marvel2XKO.exe),
   drop it into your Marvel folder (next to `umvc3.exe`: Steam > right-click the game > Manage > Browse local files)
   and run it. Click **Yes** if Windows asks for permission (once).
3. A start-up window shows what it's doing. The first time it makes a **Marvel2XKO** folder in your Marvel folder,
   moves itself in there and puts a **2XKO Marvel** shortcut on your desktop - start it from there from now on.
4. Answer **Yes** to "Play ONLINE with rollback?" for online, **No** for offline / Parsec.

Everything for 2XKO Marvel lives in that `Marvel2XKO` folder (its own copy of the game is in `Marvel2XKO\game`);
your normal Marvel and Timestone install are never changed. Settings and logs are in `%LOCALAPPDATA%\Marvel2XKO`.

## Updates

The app updates itself every time it starts (from this repo's `latest.json`, signed releases). Everyone online
needs the same version, so it doesn't ask. `auto_update=0` in `marvel2xko.ini` turns it off.

See [CHANGELOG.md](CHANGELOG.md) for what changed.

## Logs

Something broke? Press **Ctrl+F12** in 2XKO Marvel: it sends your logs and shows a report number.

## Log server (server/)

`server/logs.mjs` (Bun, no dependencies) receives the reports. Railway: deploy this repo with root directory
`server`, add a volume at `/data`, set `ADMIN_TOKEN`. The app learns the server's address from `latest.json`.

## 2v2 development build (4 players)

A separate build for 2v2 on four PCs (also 1v1 and 2 vs 1): `releases/Marvel2XKO-2v2-<version>.exe`, its own
update manifest `latest-2v2.json` (the 1v1 app's `latest.json` is not touched). It installs into its own
`Marvel2XKO 2v2` folder, never replaces the normal 2XKO Marvel, and only finds rooms of other 2v2-build players.
It updates itself from `latest-2v2.json` every start (3.98.1 and later).

Newest: [Marvel2XKO-2v2-3.99.11.exe](releases/Marvel2XKO-2v2-3.99.11.exe) - download it and double-click it (from
Downloads is fine): it finds Marvel through Steam and installs itself. Turn Steam Input off for UMVC3 first.

