# 2XKO Marvel — changelog

## 3.0.18 (2026-12-01)
- Health tiers: Ash's tweaked list from the "character health tiers" sheet (Top 145: Morrigan, Vergil, Zero;
  Upper 150: Dante, Doom, Magneto, Nova, Strider, Firebrand, Deadpool, M.O.D.O.K.; Low 160: Ryu, Tron, She-Hulk,
  Iron Man, Thor, Phoenix Wright, Felicia, Ghost Rider, Hsien-Ko, Iron Fist, Nemesis; Phoenix 240; the rest Medium 155).

## 3.0.17 (2026-12-01)
- Hold TAG = the game's normal tag, always: with an assist out, a TAP is the active tag (on release) and a HOLD
  waits for the assist to leave, then does the regular tag. Before, any TAG press with an assist out became the
  active tag (the "other" tag), held or not.
- KO'd assist: when its attack is over it stands up and stays 1.5 s (90 frames) before it leaves, so projectiles play
  out and it can be punished; cooldown after the trip 50% -> 35%.
- DHC fix: a point that leaves by a DHC (install, super follow-ups) isn't taken for a called assist any more - only a
  real assist move (0xAC-0xAE) counts after leaving point (no second active tag into it).
- Health by character tier (Ash's list: Top +45%, Upper +50%, Medium +55%, Low +60%, Phoenix 240%) replaces +60% for
  everyone (k_tier_health in app.c; the ini's health_percent goes to 100 once).

## 3.0.16 (2026-11-30)
- The 3rd pick no longer dies in front of everyone at the round start: it's put out of play only once it's off
  screen after its intro (or 6 s into the fight if it never showed).
- Online desync fixed (Ash vs Nuvic 11-30 22:37, frame 196 of the 2nd game): Timestone's rematch keeps the battle
  manager, so the rules never saw a new fight and a KO'd-assist trip from the last game ran on into the new one.
  The rule state is now reset on the battle frame counter's first frame of every fight.
- The automatic desync report is sent even if the game is closed before the 25 s wait is over (on quit).

## 3.0.15 (2026-11-30)
- Double tag fixed (Ash's video: tag into Ryu, then straight back into Sentinel before he left): the old point
  finishing its move after a tag (Sentinel's move 0x16) was taken for an assist call, so it could be tagged into
  again and it lingered. A tagged-out point is never "called" while it finishes / stands.
- Online on the P2 side: H called assists (Nuvic). The button layout was read from the game's PLAYER 1 table; the P2
  side's pad uses the PLAYER 2 table (0x2C further). Now the table of the side this PC plays.

## 3.0.14 (2026-11-30)
- Online desync fixed (Ash vs Nuvic 11-30 21:52, frame 1419; both PCs' game hashes equal up to frame 1380): the
  tag / roman cancel request sat in the plug-in's private settings copy, outside the rollback ring. After a rollback
  the PC that rolled back saw the request again and did the tag on a different frame (Nuvic's log: "a swap is
  already pending", the new point mid-air at height 50 vs 45 on Ash's). The request and its details are in the ring now.
- A desync sends the logs by itself: when Timestone reports one, the app waits for the desync dump (25 s) and sends
  the report automatically (once per 3 minutes); the start-up window shows the report number.

## 3.0.13 (2026-11-30)
- Streamlined (Ash: "pause / menu mode / fight mode is very confusing"): no setup screen or paused input at start -
  every connected controller joins by itself (1st = Player 1, 2nd = Player 2, saved buttons loaded) and a controller
  that reconnects joins again. Everyone's controller drives the menus (no SELECT tap for the cursor). No MENU MODE /
  FIGHT MODE labels, no SELECT-hold or F11 switching (menus and fights switch by themselves). The setup screen
  (F10 / SELECT+START) stays for button setup and a local team 2.
- The admin's report download ignores a UTF-8 mark at the start of admin-token.txt.

## 3.0.12 (2026-11-30)
- Online desync fixed (found by the automated soak test, r28 frame 719): both teams did an active tag on the same
  frame, both asked for the X-Factor freeze, and the two PCs gave the freeze to different teams. Now the second team
  waits until the first team's freeze has been taken (next frame) - the same frame on both PCs (state in the ring).
- Still open: Ash vs friend 11-30 21:52 (frame 1419, checksums 4 apart, team 1's tag right after its point got hit) -
  needs the friend's report (his desync dump) to compare.

## 3.0.11 (2026-11-30)
- The start-up window stays: once Marvel is up it minimizes to the taskbar ("2XKO Marvel is running") and keeps its
  "Send logs to Ash" button (usable again after 8 s). Its X / Hide only minimizes it; it goes when the app quits.

## 3.0.10 (2026-11-30)
- One clean folder: drop Marvel2XKO.exe into the Marvel folder and run it - it makes <Marvel>\Marvel2XKO (asks for
  permission once), moves itself in (the dropped copy is removed), lets this PC's users write there (so Marvel,
  Timestone and updates never need admin again), puts its own copy of the game in Marvel2XKO\game and a
  "2XKO Marvel" shortcut on the desktop. (Before, the game copy was in %LOCALAPPDATA%\Marvel2XKO\game - that old
  copy is no longer used.)

## 3.0.9 (2026-11-30)
- Start-up window (a new player "clicked on it and nothing happened"): opens the moment the app starts and ticks off
  each step - update check / download, finding Marvel, moving into the Marvel2XKO folder, the own game folder,
  Timestone found (online) or not, installing the plug-in, starting Marvel - and closes once Marvel's window is up.
  Problems are shown in it with what to do, plus a "Send logs to Ash" button that works before the overlay exists.

## 3.0.8 (2026-11-30)
- Online: +60% starting health again (the health patch was skipped under Timestone; now applied from the sim step,
  same on both PCs). Verified in the dual test: max health 16000.
- Online duo: Timestone's lobby still needs 3 picks, but the 3rd pick is taken out of play (health 0 every simulated
  frame, never a KO'd assist) - one assist, round ends when the duo is down. Verified in the dual test.
- Online rule engine reads "game running" live (it was copied once at start).
- Test tools: TM_NET_DELAY fake bad line between the dual-test games (ws2_32 hooked, loopback only, starts at the
  fight), script "fuzz MS SEED" (random mashing, all 4 players), "expect_none", TM_TS_SYNC_EVERY, scripts ts32/ts33.
  First real soak (r27) found a desync: one team's active tag happened on one game only (frame ~732) - open.

## 3.0.7 (2026-11-30)
- Online desync fixed (Ash vs Mickey, Timestone frame 624, checksums 4 apart): the 3x off-screen recovery kept its
  "health last frame" outside the rollback ring, so after a rollback one frame's boost was lost on one PC only
  (+2 instead of +6 health). That state is now in the ring and reset each fight.

## 3.0.6 (2026-11-30)
- Ctrl+F12 also sends Timestone's newest desync dump (rollback_logs\desync_*.usdp, ~100 MB, last 6 hours), so
  both PCs' dumps can be compared. The log server takes reports up to 300 MB.

## 3.0.5 (2026-11-30) - send logs with Ctrl+F12
- Ctrl+F12 zips this PC's logs (app.log, plugin.log, Timestone's logs and desync dumps, marvel2xko.ini) and sends
  them to the 2XKO Marvel log server; you get a report number. The admin's app downloads every new report on start.
  Server: 2xMarvelRollback/server (Railway); its address comes with the update manifest.
- The ini is read before the update check (it wasn't, so auto_update=0 couldn't work).

## 3.0.4 (2026-11-30) - from Mickey's log of the second test
- Both PCs' "ts sync" lines compared: the game state was identical on both PCs every second up to frame 1680,
  Timestone flagged a desync at 1710 (right after Mickey's regular tag at ~1647). Mickey's engine ran for team 0
  (3.0.2's late side - fixed in 3.0.3).
- Every rule variable now starts each fight from the same values on both PCs (stale state from a previous fight,
  e.g. g_xf_expect after "fight over", came along before).
- The per-second state check also covers each character's state flags (+0x14F0, +0x1508) and move field.
- Timestone's desync dumps are switched on in 2XKO Marvel's copy of Timestone.ini (EnableSnapDumpWrites=1): on
  the next desync both PCs write the game state, which shows exactly what split.

## 3.0.3 (2026-11-30) - second online test
- Online: back to 3 picks at character select. 3.0.1's 2-pick patch made Timestone's character select see an
  invalid team, so it played its reserve team instead of what you picked (Timestone checks every team for 3
  characters, also in the packets between the PCs). 2-character teams online need Timestone's help - see HANDOFF.
- The P2 side again: Timestone writes its log file late, so the side read from it came after the match. The side
  is now read from Timestone's own variable, found through its "character select opened as P%d" log line's code.
- The update check (3.0.2) worked: "3.0.2 is the newest".

## 3.0.2 (2026-11-30) - auto-update
- On every start the app reads https://github.com/ashskutches/2xMarvelRollback (latest.json); a newer, correctly
  signed version (ECDSA P-256, key on Ash's PC) is downloaded, checked (size, SHA-256, signature), swapped in and
  started - no question, so both PCs stay on the same version for online play. No internet = starts as is.
  `auto_update=0` in marvel2xko.ini turns it off. Publishing: tools/sign_release.py.
- Includes 3.0.1's online fixes.

## 3.0.1 (2026-11-30) - fixes from the first real online test (Ash vs MickeyFTW)
- **Desync at an active tag**: Timestone flagged a desync (frame 1154) right after an active tag into an assist
  that the linger hook was holding. The hook's table lives in our own code cave, outside Timestone's rollback
  snapshots, so a rolled-back frame could see a later frame's table. It's now rebuilt every simulated frame from
  the rolled-back rule state; the "assist move last called" table (g_amv) joined the rollback ring.
- **The P2 side's rules ran for the wrong team**: the side was only published once a second from the sim step, so
  at the fight's start the app said "side: P1 (offline / training)" and the engine decided for team 0 on BOTH PCs
  (the P2 player's buttons were replaced by decisions for the other team). The side is now read where it's used.
- **3 characters online**: the 2-character patches were off under Timestone. Online with the 2XKO rules they're on
  (both PCs run 2XKO Marvel); `online_team_size=3` in marvel2xko.ini goes back to 3.
- Diagnostics for the next test: one "ts sync" line a second online (game + rule hashes, compare both PCs' logs),
  a warning if a rollback goes deeper than the rule ring.

## 3.0.0 (2026-11-29) - 2XKO Marvel plays from its OWN game folder (Ash 11-29)
- **The Steam game folder is no longer changed.** On start the app builds `%LOCALAPPDATA%\Marvel2XKO\game`:
  copies of umvc3.exe / steam_api64.dll / steam_appid.txt / d3d9.dll (refreshed when Steam's change), junctions to
  the Steam folder's `nativePCx64` data folders (nothing big is copied), its own `nativePCx64\ui` only when the app
  has restyled UI files (`Marvel2XKO\ui-backup`): our copy keeps the restyle, Steam's gets the original back.
  The game starts from there; plain UMVC3 and plain Timestone keep working from the Steam folder.
- **Timestone (rollback) lives in the 2XKO folder too:** Timestone.asi, its loader (kept as Timestone-loader.dll),
  TimestoneUpdater, notices and the user's Timestone.ini (first time) are copied from the Steam folder. In our folder
  dinput8.dll = Timestone's loader when `timestone=1`, else our plug-in - no backups or swaps in the Steam folder.
- One-time cleanup: our old xinput1_3.dll / dinput8.dll are taken out of the Steam folder (marker check) and what
  they replaced put back; if that needs admin the app asks once.
- "Is the game running" now means OUR copy (by exe path): a plain Steam Marvel next to it isn't counted.
- ini `own_game_folder=0` = the old layout; `game_folder=` (or env M2X_GAMEDIR) moves the folder.
- **Online is asked at start** when Timestone is installed (Yes = online with rollback, No = offline/Parsec;
  ini timestone=1/0 skips the question). online_rules is on by default.
- **Your saved in-game button layout no longer matters online**: the plug-in reads the game's live bindings and
  sends 2XKO Marvel's buttons to match (Ash's save had a custom layout - the reason "the partner's assist came out
  as an attack" under Timestone).
- Works with Timestone's 11-28 update: its internals are found by code pattern / its log instead of fixed offsets.
- Two-team online test on one PC: the dual-training client now gets its controllers like a real second PC (test
  only). t-r15-ts30: assist calls, active and neutral tags on BOTH teams, game state compared every second between
  the two games: 51 equal, 0 mismatched. t-r22d-ts31 18/19: Duo snapback blocked (the point's ASSIST never reaches
  the game in Duo), team super, a real KO into Last Stand on both games, roman cancel (both games, same meter),
  KO'd character's assist (both games frame for frame), the client team's DHC; no confirmed hash mismatch. The one
  miss: the Last Stand snapback didn't come out in that run (offline gates pass it; same gate code online).
- Snap gate: a KO'd character on its KO'd-assist trip (health 1) still counts as KO'd (Last Stand stays).
- Offline regression with 3.0: gate_duo 39/39, lone35 16/16, snap32 19/20 (known), gate_vs27 28/30 (L5 timing).
- Tests: t-r10-own1 (gate_duo from the own folder) 39/39, Steam folder clean after it; t-r10-ts27e: Timestone loads
  from the own folder (host + client); its dual-training checks fail because Timestone updated itself on 11-28
  (the test-only CPU-mode offset moved) and the game window wasn't in front.

## 2.9.0 (2026-11-28 evening) - one rules path for offline and online
- **The rules now run inside the game's own simulation step by default** (ini `insim=1`, was 0), offline too -
  the same code online play (Timestone, online_rules=1) uses. ini `insim=0` = the old pad-poll path.
  Checked with the full gate suite: insim=1 gave exactly the same results as insim=0 on every gate (t-pi-* /
  t-qi-* vs t-pb-* / t-qb-*), and the 2.9.0 build with the default: gate_duo 39/39, gate_vs27 28/30 (the KO'd
  assist trip identical to 2.8.8's frame for frame - 286 frames; the 2 fails are the test's timing), lone35 16/16,
  snap32 19/20 (known).

## 2.8.9 (2026-11-28 afternoon) - FIX: active tags in normal play
- **Active tag (tag into the partner's assist) works again.** Since 2.8.3 the partner's assist is started by the
  mod (start_move), and such an assist never gets the game's "assist is out" flag (+0x1508 0x4000) - the engine
  saw "no assist out" and every active tag did nothing (and everything after it in a fight changed). The rules'
  own "called, can be tagged into" record now counts too (engine view + tag executor), offline and online.
  Found by the full gate run: t-pb-gateduo 25/39 -> t-qb-gateduo 38/39, gate_vs 27/27, gate_vs2 40/40,
  snap32 19/20 (the known KO'd-assist stay line), gate_install 11/11, gate_vergil 5/5, lone34 13/13.
- Gate scripts brought up to date (roman cancel log lines since 2.7; no snapback attempt in Duo since 2.8.3).
- insim=1 (rules in the game's sim step, also offline): identical results to insim=0 on every gate (t-pi-*).

## 2.8.8 (2026-11-28, installed as Marvel2XKO.new.exe) - online (Timestone) 2XKO rules behind ini online_rules=1; normal play unchanged
- One-PC two-game test harness (env TM_TS_DUAL=1): Timestone's dual training with its CPU mode put to 0, the
  client serves the P2 side's pad, pad slots redetected in order. Known limit: the P2 side's input never reaches
  the game in this harness (docs/TIMESTONE.md).
- Sync checksums (TM_TS_SYNC=1) every 60 sim frames: game state identical on both games in every run so far.
- Rule clock: under Timestone the tag executor's timers run on the sim frame, not the PC clock; its state is in
  the rollback ring.
- Roman cancel request as an input intent (5-frame A2 pulse); intents 1-5 now.
- Online standard rules: with the in-sim rules on, every rule setting comes from the built-in defaults
  (both PCs must agree); input-side settings stay local.
- Rule engine under Timestone (TM_TS_ENGINE=1): decides on the PC where the players are, before Timestone takes
  the input; point mask -> the side's pad, tags / roman cancel / partner assist (live or KO'd) -> intents, done in
  every PC's sim step. t-ts27b: the partner's assist started on the same frame on both games.
- Snapback block / TAC refusal (command check gate) and the X-Factor gate run under Timestone too, from game state.
- KO'd assist through the intent (sim step), Timestone's local side read and used as our team's side.
- ini `online_rules=1` (with `timestone=1`) switches all of it on without test envs (docs/ONLINE-TEST.md).
- Checked: t-ts27e 11/11 via the ini switch, t-lone40 17/17, t-vs27d same as the 2.8.6 baseline (29/30).
- Test script fix: lone32 waits out 2.8.6's KO'd assist cooldown before the second call.

## 2.8.7 (2026-11-26 early morning)
- **Strider's Ouroboros always costs 2 bars** (Ash: "Strider oroborous or whatever. Needs to always be 2 bars."):
  t-strider1 measured it: Ouroboros = Strider (id 21) move 0xdc, the game takes 3 bars (50000 -> 20000); Legion
  (0xdd) 1 bar, team super Strider + Zero 1 + 1. Now when Strider starts Ouroboros and the meter falls by ~3 bars,
  1 bar goes back (table `g_hc_tab` in plugin.c, state in the rollback ring). Real game t-strider2: twice
  "hyper cost: team 0 char id 21 move 0xdc took 30000, 10000 back", meter 50000 -> 30000; Legion untouched.
- Checked in the game: KO'd assist cooldown (t-lone38 21/21, "cooldown 143 frames (50% of the trip)", a press
  during it refused), Phoenix 150% health (t-phx1: max 6000 -> 9000, health filled).
- Rollback step 4a (TEST ONLY, needs env TM_TS_RULES=1 - normal play and normal Timestone play unchanged):
  under Timestone the app's tags go into the team pad as an assist-2 pulse (intent codec) and the sim step on
  every PC decodes them (`ts intents:` log lines). Plug-in no longer runs rule work / ic_step / the v3 input hooks
  from the pad poll under Timestone (they'd change only this PC = desync).
- Found (t-ts22e/f button scan): Timestone's -training boot runs the game on ANOTHER button layout (X L, Y M,
  RB H, A S, B A1, RT A2, LT A1+A2, LB L+H) than the default 2XKO Marvel sends (LB A1, RB A2, B H, RT L+M+H).
  So in those test runs the partner's assist came out as an attack. Test env TM_TS_LAYOUT=1 translates.
  Real Timestone play uses the player's normal game layout - worth a check that it's the default one.

## 2.8.6 (2026-11-26 night, installed as Marvel2XKO.new.exe - not tested in the game yet; jobs lone38 / phx1 queued)
- **KO'd assist cooldown** (Ash: everyone was spamming the dead assist, "spammy" -> cooldown +50%): before, it could be
  called again the moment it left, so call-to-call was just the trip. Now after it's gone it waits 50% of that trip
  (ini `ko_assist_cooldown_pct`, default 50) -> 1.5x as long between calls. Log: "ko assist: team N cooldown F frames",
  a press during it: "not yet - cooldown".
- **Phoenix +50% health** (Ash: "Phoenix needs to have more health. Maybe 50% more"): per-character health, ini
  `char_health_<id>` (36 = Phoenix, default 150; others 100). Max health (int, char+0x154C = health object +0x1c,
  from the round-start fill 0x140031790) is scaled whenever the game (re)computes it, and health / red health that
  were full go up with it. Guarded: only if char+0x1538 points back at the character. On top of the global 160%.
- Includes 2.8.5 (Timestone team pad) and 2.8.4 (lone player DHC / KO'd assist).

## 2.8.5 (2026-11-25 morning) - Timestone: our team pad reaches the game
- Under Timestone (timestone=1) the game now reads 2XKO Marvel's team pad. Our XInput exports get hooked by
  something else in the process when we're loaded as xinput1_3.dll (Steam's overlay / Steam Input most likely),
  so the game's two XInput pointers now go to internal copies of our functions. Normal (non-Timestone) play is
  unchanged (t-lone37 17/17, t-vs27c = 2.8.4 baseline).
- Real game, Timestone single-instance training (t-ts20, t-ts21): Player 1's pad walks/jumps the point,
  Player 2 as the partner calls the assist ("assist t0 c1: called"), Player 2's stick doesn't move the point.
- Test-only envs: TM_TS_PADS=1 (re-detect pad slots from the sim step - Timestone's -training boot skips the
  lobby, which is what normally activates the slots), TM_TS_LOG=2 (copy Timestone's log into plugin.log).
- Includes 2.8.4 (lone player DHC + KO'd assist).

## 2.8.4 (2026-11-24 night, Ash: "as a single player I wasn't able to call my dead assist ... and wasn't able to DHC")
- **A lone player (one person playing both characters of a team: 1v1, 1v2, 2v1) can DHC.** The app's partner-only
  DHC rule held back the point's second super even when there was no partner player to DHC instead (the game
  got the motion without the buttons). Now that rule only applies when the team really has a second player.
  Real game t-lone31 (before): DHC refused both ways; after: t-lone32 (1v2) 17/17, t-lone34 (2v1, lone team 2)
  13/13, t-lone35 (1v1) 16/16 - DHC both ways, KO'd assist, snapback, on both teams.
- **A lone player can call their KO'd character as an assist (L5) in Last Stand.** Their one ASSIST button does both:
  quarter circle forward + ASSIST = snapback (as before), plain ASSIST = the KO'd character's assist (no ASSIST goes
  to the game while that press is held, so it can't turn into anything else). Real game t-lone32: KO'd assist twice,
  snapback still allowed, no KO'd call on the snapback.
- Quarter circle tracking (snapback guard, lone L5) also sees the stick going from down-forward to forward when
  down is released (it only looked at newly pressed directions before).
- Engine tests: 604 checks (lone Last Stand for every team, point slot and facing; lone Duo unchanged). Mixer tests:
  lone and no-partner DHCs.
- Rollback (Timestone step 1, off by default): ini `insim=1` runs the rule engine and the plug-in's per-frame rule
  work inside the game's simulation step (the sAction substep 0x14014F410 - Timestone's replayed frames call it,
  but not the frame hook or the XInput poll). docs/TIMESTONE.md.
- Test runs: env `TM_GAME_ARGS` (extra game arguments, e.g. Timestone's `-training -training-cpus` dual training)
  and `TM_INSIM_DIAG=1` (under Timestone: a read-only substep hook that logs which battle frames it runs on).

## 2.8.3 (2026-11-24, Timestone step 3 groundwork + "move input trickery to the game")
- **The partner's assist call is started in the game** (default; ini `assist_call_game=0` = the old way, ASSIST
  pressed into the point's pad). Nothing is pressed into the point's controller for an assist call any more, so it
  can never turn into a snapback with the point's quarter circle, and it's rollback-safe (Timestone can't add
  buttons after it captures the input). Real game snap32: plain calls, fireball + ASSIST for both teams, linger,
  KO'd assist all fine; 0 snapback attempts, 0 rescues needed. Engine tests: 573 checks (every role and side).
- Rule state ring: everything the rules decide from is saved per battle frame and put back when the battle frame
  steps back a little (Timestone's replayed frames); a new round just clears it. Normal play: never triggers.
- Tag-out stand / safety timers in battle frames instead of ms.
- Found where each side's per-frame input lives in the game (cChr+0x21DC held, +0x21E8 pressed, internal command
  bits) - what the rules will read under Timestone (docs/TIMESTONE.md).

## 2.8.2 (2026-11-23, rollback groundwork for Timestone)
- Assist linger hold counts battle frames instead of milliseconds (no wall clock in the rules: identical on both
  PCs and in replayed frames; also stands still during a freeze). Real game lg28 (Doctor Strange, 3 types):
  attack + hold = 210 f as before.
- Engine rollback-replay test: rewind to a saved frame and replay 80 frames with the same inputs and game state ->
  identical masks, actions and state, for every team, role and facing (549 checks).
- docs/TIMESTONE.md: step 3 design (rules inside Timestone's replayed tick via the sAction substep 0x14014F410,
  partner intents in unused mask bits L3/R3/BACK, our state in a ring by battle frame).

## 2.8.1 (2026-11-23, Ash: KO'd assists cut short, assists lost during specials in 4-player, "move even more input trickery to the game")
- **Assist calls no longer lost while the point does a special.** Ash's sessions: of 54 snapbacks the gate refused in
  Duo, 51 were partner assist calls that landed on the point's quarter circle, and no assist came out (job snap29:
  fireball + the partner's ASSIST 50 ms later lost the assist 3/3; a quarter circle alone was fine). Now, when the
  game's own command check refuses a Duo snapback and the partner called in the last 12 frames, the plug-in starts
  the partner's assist itself (the same call as fast recall). Inputs untouched. Real game snap30: 4/4, both teams.
- **L+M+H+S reaches the game as pressed** (no more S taken out in Duo): the game's own X-Factor check refuses it
  (2.7 gate). Real game snap30: no X-Factor for either team. The S is only removed if that gate isn't hooked.
- **KO'd assists play out in full** (Ash: Doctor Strange's Daggers of Denak never came out). 2.7.1 started the exit
  jump as soon as the move left 0xAC-0xAE, but most assists hand over to the character's own special after ~30
  frames (Ash's log: exits at f27-31). Now the KO'd character leaves when the game drops it back into the KO pose
  after its attack (0x72), or at the same stay time as live assists (linger_total_frames, 3.5 s). Real game snap30.
- Under Timestone: the game's DirectInput goes through the plug-in (import table only), so it reads the team pads
  (Ash's live test 11-22).
- Engine tests: 533 checks (every role and side).

## 2.8.0 (2026-11-22, Timestone integration step 1: Ash "let's just integrate timestone")
- **Runs next to Timestone** (tilderain's UMVC3 rollback mod, github.com/tilderain/Timestone): when `Timestone.asi`
  is in the game folder, the app leaves Timestone's `dinput8.dll` (its ASI loader) alone and installs only our
  `xinput1_3.dll` (an old copy of ours in the dinput8 slot is removed, Timestone's loader put back from our backup).
  The plug-in then runs **inputs only**: it serves the mixed team controllers but never writes game memory or patches
  game code (rule engine, frame hook, command gate, health, linger, team size, watches all off), so Timestone's
  rollback sees an untouched game. The app shows a "TIMESTONE found" line. Rename Timestone.asi to go back.
- **Opt-in**: `timestone=1` in marvel2xko.ini (default off: the app backs up Timestone's loader and runs normal
  2XKO, so a Timestone install doesn't break normal play). Under Timestone the game's XInput pointer cells are
  pointed at the plug-in (data only). Open: team pads still don't reach the game under Timestone (docs/TIMESTONE.md).
- **Loading screen in the 2XKO look** (`nativePCx64\ui\cmn.arc`, `ga_load_img_a`): paper, ink silhouettes, yellow
  halftone strips, 2XKO MARVEL wordmark. Tools: tools/look (MT .arc/.tex read/write). Main menu art restyle tried
  and reverted (barely visible in game, broke the test runner's screen recognition).
- Players install Timestone from its own releases page; our zip ships only our files. Next: our rules made
  rollback-safe (their changes saved/restored with Timestone's snapshots).

## 2.7.1 (2026-11-21, release candidate for friends / the community: unit tests pass (525), real-game jobs below; full gate on "deploy")
- **TACs refused in the game itself, not by changing inputs** (Ash 11-13/11-21: input rules were "messing up
  peoples' inputs"). The game's command check (passesLineRestrictions, same hook as the snapback gate) now refuses
  the TAC command lines: up TAC = line 0x10 type 5, down = 0x11 type 5, side = 0x0F type 6, all with S alone (0x4000)
  at +0x20 (jobs t-tac29, t-tac30, t-tac31). The snapback is type 6 with 0 there, specials have 0x80, normals are
  type 2. The old input rule T7 (strip the direction from S in an air combo) is off; it only comes back if the hook
  can't be installed. So S + direction in an air combo is a plain air S, and every other input reaches the game
  unchanged. ini: `no_tac=1` (0 = TACs allowed), `tac_gate=1` (0 = the old input rule). `no_tac` now also reaches
  the engine (2.7.0 only passed it to the old mixer, which is why the first TAC capture t-tac28 never got a TAC).
- **Last Stand: the KO'd character's player calls them as an assist** (RULEBOOK L5, Ash 11-21: "in this release").
  In Last Stand the KO'd partner's player presses ASSIST: the plug-in gives the KO'd character 1 health for the trip,
  starts their own assist move (assist type read from the character), starts the exit jump (0x157) as soon as the
  assist move ends, and sets health back to 0 when they're off screen or got hit. The engine keeps them KO'd the whole
  time (no tags into them, Last Stand stays on, the round ends as usual). Not while the point is being hit; a lone
  player's ASSIST stays the snapback. Real game (t-ko29, t-ko30): Frank's shopping cart, 210 frames per trip, back
  to 0 health, works twice in a row. `ko_assist=1` (0 = off). Engine tests L5 x5 on every role and side.
- **Flight sticks warned about**: a flight stick, throttle, HOTAS or wheel plugged in (DirectInput type or name)
  shows an orange "Unplug before starting Marvel" line in the app (they crash the game at boot, Ash 11-13).
- **New look for the app window: "Comic Panel"** (Ash 11-21 picked B of three directions on the design canvas):
  paper background, black ink outlines with offset shadows, Impact headings, Team 1 blue / Team 2 red, a yellow
  halftone strip and a yellow "2XKO" wordmark panel; black footer. The see-through player strip over the game stays dark.
- How-to (installed next to the game) and the player guide updated: Last Stand, roman cancel, KO'd assist, no TACs,
  even assist time, flight sticks.

## 2.7.0 (2026-11-14, in testing: unit tests pass, real-game pilot job p27a-0460 queued)
- **Roman cancel = the game's own X-Factor cancel, without the glow or boost** (Ash 11-14: "ideally we just want it
  to be like x factor but without all the glowing"). L+M+H+S goes to the game untouched when roman cancel is allowed
  (Last Stand, 1 bar, point not being hit / blocking), so nothing carries over and the timing is the game's own.
  The plug-in pays the bar and removes the boost + red glow as it starts (`rc_native=1`; 0 = the 2.6 way).
- **Free X-Factor in neutral fixed** (Ash 11-14: "Xfactor in nuetral with no bar ... didn't glow"). The game's check
  (0x1400218B2) only refuses X-Factor when the team's "used up" flag (T+0x58 bit 4) is set; 2.6 only zeroed
  uses-left (T+0x2A8) and even cleared that flag after every tag flash / roman cancel, so the game's X-Factor started
  whenever the four buttons landed a frame apart. Now the engine decides every frame, right before the game's update,
  and writes the flag: the game itself refuses it outside roman cancel.
- **Assist linger for every assist** (Ash 11-14: Akuma's flip assist left faster). Linger only started when the
  assist's last move was the assist move itself; assists with a follow-up (landing, second part, fall) went straight
  out. Now any assist called this trip lingers.
- **Even assist time** (Ash 11-14: "change the stay time based on all the assists to sorta even it out"): every
  assist now gets about the same time from its call to the start of its exit, `linger_total_frames=210` (3.5 s):
  hold = 210 - its attack, within `linger_min_frames=20` / `linger_max_frames=180`. Doom's missiles hold ~1.1 s,
  Morrigan's gamma ~2.8 s. `linger_total_frames=0` = the old fixed `assist_linger_ms`.
- **Haggar's alpha lingers**: his Double Lariat spends his own health, which counted as "got hit" (no linger, no
  tag in). Health spent during the assist's own move no longer counts.
- **Online desync detector** (docs/ONLINE-PLAN step 3): every 60 battle frames the plug-in hashes what the fight is
  (battle frame, meters, each character's slot, x/y, health, move, hitstun, on-screen; never addresses, which differ
  per PC). Online, the app sends each hash to the other side; the first frame whose hashes differ is logged as
  "online: DESYNC at battle frame N" (both plugin.logs then hold that frame's values, "fight hash FN"). The 10 s ping
  line also says how many checks matched. `TM_FH_LOG=1` logs the hashes offline (tests). net tests 21/21.
- **Assist timing log** for the all-assist sweep: one `assist timing:` line per trip (battle frames: attack, held,
  total on screen, move chain). `tools/make_assist_sweep.py`, `tools/assist_report.py`, scripts `as27-1..50`, `as27p`.

## 2.6.8 (2026-11-13, candidate: unit tests pass, Wine suite + gate not run yet)
- **S + another attack button keeps its stick direction in air combos** (Ash 11-13: Spencer's down-forward zip,
  H+S, didn't come out mid-combo). The no-TAC rule (T7) stripped the direction from every fresh S while our point
  was airborne and theirs was hit. Now it only does that for S on its own (a real TAC); L/M/H held with S, or
  pressed up to the end of the 5-frame window, cancels it. Engine + mixer, tests T7b + test_mixer.

## 2.6.7 (2026-11-10, released: gate green, sha256 c075a28943cb...)
- **No roman cancel out of hit stun or block stun** (Ash 11-10). Last Stand's L+M+H+S is refused while the point is
  being hit, thrown, knocked down or blocking ("No roman cancel while you're being hit..."), no meter spent. The
  engine refuses it and the plug-in's executor checks again (covers the older app path too).
- Online step 1 (not yet the tab): `--host PORT` / `--join ADDR:PORT` version lock + ping (docs/ONLINE-PLAN.md).
- Gate: three new L1 steps in gate_vs (block stun, hit stun, works again after) - 15/15. One gate_sidesA run crashed in the menus before any fight (before any changed code runs; 2 re-runs on the same exe passed).

## 2.6.6 (2026-11-10, released: gate green, sha256 f68a756ff80e...)
- **Tags only at intended times** (Ash 11-10: "only tag at intended times ... tag assist and base game tag").
  - No assist tag, regular tag, assist call or team super while the point is being thrown, knocked down, hit,
    juggled, getting up or blocking. Free again as soon as the game hands control back.
  - Assist tag only once the assist has actually arrived (12 frames on screen). An early TAG is not buffered any
    more: that buffered tap was the "tag where you come in from off screen".
  - Only real assists linger: a tagged-out point's exit used to count as "assist out" and swallowed the held TAG.
  - Crossover counter only from blockstun (it also worked out of hitstun).
- New gate rule **T14** + jobs `gate_statesA` / `gate_statesB`: throw, sweep, launch, chain and block on each side,
  TAG tapped during each reaction; `tools/gate_report.py` reads the victim's move from the trace and fails any tag
  that happens while it is reacting. 53/53.
- Gate D18 step updated for the new refusal note text.

## 2.6.5 (2026-11-08, released: gate green, sha256 818fa69751c0...)
- **Tags: the point decides every tag, and a tap can't raw-tag you in by accident** (Ash 11-08).
  - Assist tag: TAP TAG while the partner's assist is out (unchanged).
  - Regular tag: HOLD TAG with no assist out (`tag_hold_ms=250`, 15 frames). Keep holding and it happens at the
    first neutral frame, like the game's own hold-assist tag. Free.
  - A TAG tap with no assist out does nothing (a mistimed assist tag used to raw-tag a lone player in).
  - The partner's TAG does nothing (it used to be the neutral tag); holding ASSIST never tags.
- Gate: D10 / D11 rewritten for the new rules (both sides); Wine scenarios for hold, tap, partner hold, ini.

## 2.6.4 (2026-11-08, released: gate green, sha256 a2156c214faa...)
- **Fixed: inputs leaking between the two sides.** While the P1 side's second character was on point, both points
  could do the same move: one side's buttons also went to the other side's point (Ash 11-08: "p2 and I shared
  inputs", seen with Super-Skrull). The game updates characters on several threads at once and the rule engine
  tracked "the character reading input now" in one shared variable; it is per thread now.
- New gate rule **T13** + jobs `gate_sidesA` / `gate_sidesB`: one player per team, each point presses L M H S and a
  special alone, then tags, through every slot pairing on both sides; `tools/gate_report.py` fails it if the other
  point moves. 2.6.3 fails 6 of 20 checks, 2.6.4 passes 32/32.
- Gate D19 setup waits for the partner to leave before calling (it called at the very edge of the fast-recall
  window and missed by one frame).

## 2.6.3 (2026-11-07, released: gate green, sha256 e3a63200d6cd...)
- **Beta and gamma assists now linger too.** Only the alpha assist (move 0xAC) used to stand around after its attack;
  beta (0xAD) and gamma (0xAE) jumped straight out, so e.g. Akuma's tatsu assist was gone before the point could tag.
- **Assists stay out 2x longer**: `assist_linger_ms=2000` (was 1000; Ash 11-07).
- **Fast recall calls the right assist.** Calling a tagged-out partner out of its exit jump always started the alpha
  assist, whatever type was picked at character select ("sometimes a different assist comes out"). It now starts
  that character's own type (read from the character, +0x2DBC; checked against every real call).
- Tag freeze 20% shorter: **13 frames (~0.22 s)** (`tag_freeze_frames=13`, was 16).

## 2.6.2 (2026-11-07, not released)
- Tag freeze shortened twice (Ash 11-07, "25% off", then "another 25% off"): **16 game frames (~0.27 s)**, was 30
  (`tag_freeze_frames=16`). The tag banner follows it.
- 2XKO Marvel won't run next to another copy of itself: at startup and every 3 s it looks for another Marvel2XKO*.exe
  or a second game and offers to close it (an old pre-2.0 app on the same controller link crossed two players' inputs).

## 2.6 (2026-11-05)
- Tag freeze **0.5 s** (`tag_freeze_frames=30`, was 60; Ash 11-05).
- **Tag banner** during the freeze: a band sweeps across in the tagging team's colour, "TAG!  RYU IN - FRANK WEST
  OUT", fades with the freeze (`tag_banner=1`).
- HUD: a character with no player name (e.g. Super-Skrull) no longer slips off the name card.
- The app window shows its version (v2.6) and app.log starts with it.
- **Tagged out mid-move = finish it** (D19, Ash 11-05): the old point finishes whatever it was doing (normals,
  specials, supers, air moves - full length), lands, stands 1 s, then jumps out (`tagout_stand_ms=1000`). Before,
  our own 1.5 s safety timer sent it out mid-move. Tested on Iron Man, Doom, Dante, Magneto, Sentinel and Zero,
  8 moves each (`tools/make_tagout.py`, `tools/tagout_report.py`). Got hit meanwhile: the game takes over, and it
  is never yanked out of a hit reaction any more.

## 2.5 (2026-11-05 night) - the rule engine plays the fight, snapbacks only in Last Stand, release gate
- **`engine=1` by default**: the v3 rule engine (`src/engine.c`) decides who controls what every game frame
  (assist calls, active / neutral tags, team super, DHC, crossover counter, roman cancel). If the frame hook
  can't be installed (unknown game exe, `frame_hook=0`) the app keeps deciding, as in 2.4 (`engine: hooks not
  available` in plugin.log). `engine=0` = 2.4 behaviour.
- **`snap_gate=1` by default**: in Duo the game itself refuses the snapback command (point's quarter circle +
  the partner's assist call can no longer snap by accident), so the 170 ms assist guard is off (`snap_guard_ms`
  only applies when the gate isn't live). In **Last Stand snapbacks are allowed**.
- **Installs cost 2 bars** (Ash 11-05): Zero's Sougenmu (214XX, move 0xDD) and Morrigan's Astral Vision (22XX,
  move 0xE1) take 2 bars. With only 1 bar the install is cancelled into neutral and the bar given back
  (`install_cost_bars=2`, `install_moves=13:dd,15:e1`, `src/install_cost.c`).
- **True 0.5 s assist wait after a tag** (D2b / O20, `fast_recall=1`): a tagged-out character still jumping out
  can be called again 0.5 s after the tag; the plug-in starts its assist move itself instead of waiting ~1 s for
  the game to see it leave the screen.
- **No tags while getting hit or blocking** (D18, Ash 11-05: "a rule for everyone"): the point's active tag
  and the assist player's neutral tag are refused while the point is in hit or block stun (both teams; the HUD
  says "Can't tag: you're being hit / blocking"). The crossover counter (D5) still works from block stun.
- **Charges survive a pause**: a button the point holds from before another player's pause stays held through
  the pause menu and after it (L / M; B and A are the menu's keys), so Vergil's Round Trip charge isn't lost
  (gate_vergil found it).
- **Crossover counter from a long block**: standing guard (move 0x1E) now counts as block stun even when the game's
  stun timer reads 0 (a blocked Shinku Hadoken), so the crossover counter (D5) and D18 see it.
- **Release gate green** on the shipped exe (docs/GATE-RESULTS.md: Training Duo 32/32, Versus team 2 33/33,
  Versus KO / Last Stand 18/18 + L5 stretch, Vergil 5/5, installs 11/11).
- **Team 2 pause** is logged like team 1 ("pause: Player N paused", "pause: over").
- **Team 2 character select**: each team-2 player now keeps the cursor until they confirm their own assist type
  (like team 1 since 2.1; found by the gate, job 0120).
- **Release gate** (`docs/RELEASE-GATE.md`): `tools/make_gate.py` writes real-game test jobs for every rule
  (Training: Duo rules; Versus: both teams + a real KO for the Last Stand rules; Vergil: charge moves),
  `tools/gate_report.py` turns the runs into `docs/GATE-RESULTS.md`. No build ships unless it is green.

## 2.4 (2026-11-04 night) - 1-second tag freeze that cancels nothing
- **Active tag freeze = a real 1 s freeze** (60 game frames, `tag_freeze_frames`). It uses the game's own pause
  switch (the one its pause menu uses), so the whole fight stops and then carries on exactly where it was: supers,
  assists and attacks are no longer cut by the freeze (the old freeze was the X-Factor activation, which cancels
  the team's move). No pause menu appears; START is ignored during the freeze.
- **Inputs during the freeze aren't lost**: every change of a team pad during the freeze is played back one per
  frame right after it, so a super motion entered during the freeze comes out as soon as the fight runs again
  (real game: tag then super 150 ms / 600 ms later both pass, job 0093).
- New: the plug-in hooks the game's per-frame tick (v3 groundwork, `docs/ARCHITECTURE-V3.md`). If the game exe
  isn't the one we know, or `frame_hook=0`, everything falls back to 2.3's X-Factor flash.
- Research switches (off): `v3_probe=1` (Phase 0 probe, `src/v3probe.c`), `engine=1` (the v3 rule engine plays the
  fight, `src/engine.c` / `src/v3adapter.c`).
- **Tagged in mid-air**: if the new point is still falling when the freeze ends (e.g. Wolverine's assist), the
  replay waits until it lands (max 30 frames), so a super entered during the freeze still comes out (job 0112
  found it, 0113 fixed: Wolverine 9/9).
- Real game on the release build: Ryu 15/15 (job 0114: super→tag, tag→super 150/600 ms, partner DHC, freeze tests),
  Wolverine 9/9 (job 0113). Fake game: 88/88 (76 old scenarios + 11 new + unit tests).
- Research switch `snap_gate=1` (off): snapbacks refused in the game's command check in Duo (O3).

## 2.3 (2026-11-04) - roman cancel costs 1 bar
- Last Stand roman cancel (X-Factor input) now costs **1 full bar** (was half). A 2.x settings file is upgraded once
  (`rules_version=3`, `roman_cancel_cost=10000`). The HUD shows "RC: NEED 1 BAR" until you have it.

## 2.2 (2026-11-04 afternoon) - controls, pause, character select
- **Character select: everyone picks their own character AND their own assist type.** The cursor used to move to
  the next player the moment a character was picked, so the next player picked your assist. It now stays with you
  until you confirm the assist (and have let go of the button), then moves on. Setting: `css_own_assist=1`.
- **Anyone can pause** (START) in a fight, and the player who paused drives the pause menu until the fight runs
  again (the app watches the game's battle clock). Before: only Player 1 could pause, and only the point player
  could move the pause cursor.
- **Any controller: hold SELECT + START 1 s = open / close the setup screen** (the host's F10).
  **Hold SELECT 1 s = switch fight / menu mode** (the host's F11). Fight/menu still switch automatically.
- **Button setup: ASSIST + TAG, plus two CUSTOM buttons** (the old ASSIST 2 slot). After pressing the button for
  CUSTOM 1/2, tap your own L / M / H / S to choose what it sends (e.g. just L = a second LP for charge characters,
  or L+M), then press the custom button again. SELECT skips. Saved per player like the other buttons
  (`C1`/`C1SEND` in profiles.ini). The old fixed macros still load from old profiles but aren't in the setup.
- **Tagged-out character's assist**: the app holds back that player's assist button for 0.5 s after a tag
  (`tag_assist_wait_ms=500`). The game itself still won't call a character that hasn't finished its exit jump,
  which takes about 1 s, so in practice the wait is ~1 s. Making the game's exit shorter didn't work safely yet
  (moving the character works, but the game still waits for the exit move; writing its state by hand broke the next
  tag), so that part is off (`tag_quick_exit=0`).

## 2.1 (2026-11-04 afternoon) - in-game HUD
- **HUD under the health bars** (both sides), glued to the game window: it follows the window, scales with any
  window size / resolution (16:9 letterboxing handled, display scaling handled), never takes focus or clicks.
  Shown in fights while the game is the active window. Row 1: player -> character for both characters, point in gold
  with a marker, KO'd greyed and struck through. Row 2: "<CHARACTER> OUT - TAG READY" while an assist is on screen
  (cyan), "ACTIVE TAG!" (gold flash) / "TAG" (neutral) when a tag happens, "LAST STAND" + "RC READY" /
  "RC: NEED 1/2 BAR" + "SNAPBACK" in Last Stand, "ROMAN CANCEL!" flash. The old top-of-screen strip now only shows
  in menus. Settings: `hud=1` (0 = off), `hud_alpha=235` (60-255).
- Doesn't show over exclusive fullscreen (Windows draws nothing over it): use windowed or borderless.

## 2.0 (2026-11-04, overnight; 1.0 = the 02:13 build, backed up in backups\2XKO-Marvel-1.0)
Everything below was tested in the REAL game by the new test runner (testbox, runs 0019-0022) and in the fake-game
suite (74 scenarios, both teams, both sides: 74/74).

**Rules (Ash, RULEBOOK.md)**
- **Health 160%** (was 150). Real game: Ryu 16000, Frank West 16800.
- **Off-screen recovery x3** (`regen_percent=300`): the plug-in measures the game's own red-health recovery (+2 per frame
  for a benched character) and adds twice that. Real game: 5000 -> 5356 health in 1 s.
- **Neutral tag = the ASSIST player's TAG** (free, no freeze, from neutral). **The point can't tag out.**
- **Active tag = the POINT's TAG** while the partner is out (20% bar). Unchanged.
- **Team super = the point's TAG + ASSIST together** (either order within 50 ms; the point's TAG waits 50 ms for it).
  Real game: 2 bars spent, both supers come out.
- **No snapbacks while both characters live; LAST STAND** (a team lost a character): its remaining player gets the
  **roman cancel on the X-Factor input** (half a bar) and the **snapback** (quarter circle + ASSIST). Per team, both
  sides. Real game: snapback move comes out only in Last Stand; roman cancel only in Last Stand.
- Settings: a 1.0 marvel2xko.ini is upgraded once to the 2.0 rule values (`rules_version=2`); other settings kept.

**Fixes: supers around tags (Ash: "supers are cut short or don't activate if you tag too early")**
- **Root cause 1:** the tag "freeze" was the X-Factor activation played 6 times. Only the first one freezes; the other
  5 last a frame each and every one CANCELS the team's current move, so a super started right after a tag was
  cancelled. Now one flash (`tag_flash_count=1`). Real game: the new point's super comes out at 100/350/700/1200 ms.
- **Root cause 2:** the "old point stuck on screen" watch forced the exit jump 1.5 s after a tag, cutting a super that
  was still running (super, then tag). Now a character in its super is left alone until the super ends.
- **Tag freeze first** (`tag_flash_first=1`): the X-Factor freeze is requested first and the swap is written the
  moment it starts.

**Fixes found by the all-character sweep (06:00-08:30)**
- **Player 1 couldn't DHC as the partner** and had to use the real ASSIST button for his assist calls, while Player 2
  could call with any button. Cause: in a Duo the team list's empty 3rd entry counted as a second character of
  Player 1. Now only the two real characters count, and the empty entry is ignored completely (a first fix without
  that made every Player 1 button also send Assist 2 = RB: in the pause menu A turned pages instead of selecting).
- The old point's exit jump right after the new point's super no longer reads as "still in its super".
- The 8 s "super ran too long" cap logs its own message.
- **Early TAG** (handshake): the partner calls the assist and the point TAGs straight away — the game needs
  ~150-250 ms to put the assist on screen, and a TAG in that gap used to do nothing. Now the point's TAG waits up to
  0.5 s for the assist that was just called (both teams). Real game: TAG 0 / 50 / 120 ms after the call all tag.
- **Motion carry**: a super motion started within ~50 ms of the partner's TAG lost its first directions (the new
  point wasn't point yet). Now the new point's last 150 ms of directions are replayed to the game, one per frame
  (`tag_motion_carry_ms=150`, never after a DHC). Real game: 236 started 0 / 30 ms after the TAG press → super.

**All-character sweep (real game, 50 characters, docs/SWEEP-RESULTS.md)**
Per character with Frank West as partner: super → tag (the tagged-out character's super runs its full length),
tag → super at 150 ms and 600 ms, and the partner's DHC. One boot per character.

**Testing**
- **Test runner** (testbox\TestRunner.exe, docs/TESTBOX.md): boots the real game with a test build, plays it with
  fake controllers from a script, screenshots the game window, collects logs; Claude iterates unattended.
- Script engine in the app (`TM_SCRIPT`): presses, motions, screen recognition for the menus, checks on live game
  state, memory pokes, traces, memory recordings.
- Logs go to `M2X_LOGDIR` when set (test runs never touch Ash's logs).

**Known / next**
- The tag freeze is still short: in a normal tag the X-Factor activation lasts about a frame. A real 1-second freeze
  needs the game's freeze code (disassembly: needs read access to the game folder).


## 2026-11-04
- **Neutral tag off** (`raw_tag=0` default): the TAG button only tags while the partner is out as an assist.
- **Team super = quarter circle + an assist button** (from the point; LB+RB together still works). Snapbacks
  are gone (`snap_team_super=1`; 0 brings snapbacks back).
- **Neutral tag refused for P1**: the game sometimes leaves a stale stun value on a standing character. Stun now
  only counts while it's counting down (also used by the crossover counter and the TAC block).
- **Active tag turned into a neutral tag** with some characters (e.g. id 49): they bring a companion object
  that sits 3rd in the team list and also says "position 1", and it was taken for the partner. In 2-character
  games only the first 2 list entries count now.

## 2026-11-03 (late)
- **3rd character bug**: whichever side finished character select last got a 3rd character (the game goes to
  loading and stops reading controllers, so its 3rd slot was never emptied). The slots are now kept empty from
  the plugin's own thread until the fight starts. This broke P1's active tags after a player rejoined.
- **Roman cancel off** by default (`roman_cancel=1` turns it back on).

## 2026-11-03 (playtest fixes)
- **Neutral tag is free**; the active tag still costs 20%.
- **TACs removed** (`no_tac=1`): S + direction during an air combo goes out as a plain S.
- **Tag freeze 2x longer**: 6 freezes back to back (`tag_flash_count=6`, max 10).
- **Roman cancel** now really cancels the move (the freeze played but the character kept going).
- **Stuck old point**: a character tagged out mid-move (Doom flying) is sent out after 1.5 s.
- **Charge moves** (Vergil's Round Trip): a button held through the fight start is no longer ignored; a
  charge button held from before a super is no longer dropped when the point's second super is blocked;
  team 2 no longer flips to "menus" on one bad read (it re-masked held buttons); the plugin repeats the last
  good pad instead of a blank one if a read collides with a write.

## 2026-11-03 (F10 polish)
- **Status strip**: small see-through bar at the top showing who's playing on each side, player in control in
  gold (`status_strip`, `status_strip_pos`).
- F10 polish: app name (said TEAM MIXER), POINT/ASSIST/MENUS badges no longer cover the card titles, card
  hints no longer run into the next card.
- Freeze pass: controller vibration is sent after the lock is released (XInput can stall); window drags no
  longer logged as slow.

## 2026-11-03 (bug pass)
- **Hit assist** now means it lost health on this trip (or is in the hit reaction). +0x4154 alone could be set
  while its own attack connected and block a legal tag.
- **Crossover counter**: "blockstun" = stun AND the game switched to a reaction move (not the point's own
  attack connecting); the point's analog stick no longer fights the forward input.
- Requests made between fights (tag, roman cancel) are dropped instead of firing at the next match start;
  per-character state (linger, air fix, hit/called flags) is cleared when a fight ends.
- A lone player can tag/roman cancel from a character nobody owns (team 1 had no fallback).
- Roman cancel throttle per team (one team's cancel no longer blocks the other's for 0.5 s).
- Rematch keeps everyone on their own character for **2-character teams and team 2** (identity mapping used to
  give up on 2-character teams and team 2 had none).
- F6 mid-fight re-maps characters; team 2 cards 3–4 clickable; a controller can't be team 1 and the P2-side pad
  at once; "6 controllers max" text.
- Controllers 5–6: a PlayStation pad in use needs 8 matching presses (not 2) before it's treated as a
  duplicate; a 5th/6th Xbox pad survives a short XInput blip (2 s); unplugged ignored pads are noticed.
- Tests: 52 scenarios (+ assist attack connecting isn't a hit, + crossover not on the point's own hit).

## 2026-11-02 (23:40)
- Tests for both sides: our team on the P2 side (14 scenarios), facing left/right, team 2 with two players
  (`TM_FAKE_YJOIN=2,3`). 52 scenarios total.

## 2026-11-02 (late, 22:40)
- Active tag costs **20% of a bar** (was half).
- **One active tag per assist call**: no tagging straight back into the old point.
- **Roman cancel**: the point's L+M+H+S, half a bar, X-Factor-style freeze with no boost/glow.
- **Partner crossover counter** from blockstun (forward + assist on the partner's own stick; option for plain
  assist).
- Costs verified per team (team 2 pays from its own bar); app log shows the right team's meter.
- Tests: 32 Wine scenarios (team 2, roman cancel, crossover, tag limit) + new mixer unit tests.

## 2026-11-02 (late)
- **PlayStation controllers** (DualShock 4 / DualSense) and other non-Xbox pads work directly (slots #5–#6),
  with duplicate detection for DS4Windows/Steam mirroring. Xbox pads 5–6 still only once 4 are connected.
- Docs: README + docs/ (player guide, rules, settings, architecture, developing, troubleshooting, roadmap).
- 2v2 Marvel dropped as a project.

## 2026-11-02 (night playtest)
- **Tests**: `tests/run_all.sh` — mixer unit tests + 18 Wine scenarios. Fake game gets memory pokes, fake
  X-Factor, fake RequestTeamChange; fixed its characters being too small (0x3000 < hitstun at +0x4154).
- **F10 freezes**: controller 5–6 search only at start and on device change (was every 2 s, ~10 s each); its
  own window; XInput polled outside the lock. Watchdog FREEZE report, lock and slow-step logging.
- **Tags**: only the TAG button tags (`xfactor_input_tags=0`, its S leaked as a launcher). No tag into an
  assist that got hit; a hit lingering assist isn't pulled out of hitstun.
- **DHC**: the partner's motion wins even while the point holds the stick (after a confirmed super).
- **Only the point tags** (like 2XKO); the partner only calls the assist.
- **Tag rules**: no tags when KO'd; neutral tag only from neutral (no blockstun tags).
- **Tag freeze** plays 3 times (`tag_flash_count`).
- **Supers**: confirmed by the meter dropping; the partner's stick only takes over on a fresh motion. Fixed
  dashes/supers breaking for 2.5 s after a crouch + plink dash.
- **Controllers 5–6** via DirectInput, only once 4 XInput pads are connected (`extra_controllers`).
- KO recordings (research).
- Deploy location fixed (builds 01:02–01:37 went to the logs folder and were never loaded).

## 2026-11-01 / earlier on 11-02
- Team 2: join with Y, own button setup, tags; 4 players; leave needs SELECT 2 s.
- Tag prediction (no wrong-button moment after a tag); tag in blockstun (later removed); neutral tag via
  RequestTeamChange; ¼-bar costs; tag flash; team size 2; plink fix; air tags; assist linger hook.

## 2026-10-31
- Project split from Team Mixer; tag assist research; partner assists; partner-only DHC.
