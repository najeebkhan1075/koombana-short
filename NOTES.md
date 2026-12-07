# SS Koombana 1912 — build notes
Queue-3 #10, build-ahead. Platform assigned later (next free).
Platform-agnostic: GitHub workflow prepared locally at
~/workspace/koombana-workflow-render.yml (20 chunks 0-2007,
env-mode CHUNK_START/CHUNK_END/SCALE, jpeg frames %05d.jpeg,
stitch image2 -framerate 30 before -i, explicit maps, no -shortest)
+ modal/ folder (adapted from windscale-short/modal,
volume koombana-frames, 2008 frames, 41x50 chunks).
Repo has NO .github/workflows (workflow added by parent at launch).
Env-mode render-frames.mjs: jpeg .jpeg names, comp KoombanaShort.
- Facts verified 2026-12-07 (WA Museum, Scitech Dark Water,
  NOAA AOML, Port Hedland Historical Society, WA Museum 2019
  search proposal): 20 Mar 1912 Port Hedland->Broome, pearl divers
  warned, luggers hid, Bullarra through eye lost funnel to Cossack,
  Koombana vanished, about 150 aboard (disputed 140/150/157),
  wreckage door/cushion/boards near Bedout Island, wreck never
  found (1973 sighting unconfirmed, 2019 search proposal), ballast
  belief vs court cyclone-alone, storm warnings urged, State
  Shipping Service followed, Loss of the Koombana exhibition at
  Koombana Cottage/Dalgety House Port Hedland. Roseate Pearl
  legend unverified, not used.
- SENSITIVE: no bodies, no death jokes, no people in cyclone
  (1/5), wreckage (6) or search (11) shots; music dropout
  cyclone->Luckily (22.75-36.50).
- Script 227 words 16 sentences, voice avocado_v2:vdc_3756
  speed135, 66.921s, 2008 frames, words scale 0.9660.
  Mix -14.0 LUFS (ffmpeg ebur128), true peak -1.2 dBTP,
  music +3 / SFX -6.
- Shots: 0-179 cyclone hook spiral/waves, 179-332 port pride
  mail/pearlers, 332-495 divers/luggers/barometer, 495-683
  departure both ships, 683-902 cyclone funnel falls 28.085s,
  902-1095 wreckage search lighthouse, 1095-1282 funnel-less
  Bullarra golden, 1282-1401 ballast tank slosh, 1401-1555
  half-full bottle car, 1555-1725 court storm signal,
  1725-1894 search plane/sonar/buoys, 1894-2008 exhibition
  cottage wreath lighthouse golden.
- World: black coastal steamer single funnel buff band, port
  jetty crates/mail sacks/pearl shells, pearl luggers + mangroves,
  barometer, cyclone spiral rings, wave crests + rain streaks,
  Bullarra with detachable funnel, cabin door/cushion/boards,
  ballast cutaway, red car + sloshing bottle, storm-signal mast,
  exhibition cottage, sonar rings/buoy track/wreck shadow,
  search plane, lighthouse, Pilbara hills, memorial wreath.
  Stills inspected (12 + fix rounds: cameras pulled back so ship
  fits, hills lowered/farther, waves/rain shrunk, barometer into
  frame, folk enlarged, shot-7 foreground folk removed, sonar
  only in search shot, bottle camera inside tree ring).
- tsc clean. 5-frame 2K jpeg test passed (frames 100-104,
  1440x2560). On finish verify exactly 2008 frames, 1440x2560,
  30fps, ending, blackdetect; numbered delivery + Drive
  "3D 2k shorts" + title/hashtags (parent assigns number/platform).
