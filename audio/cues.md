# SS Koombana - soundtrack cue sheet

All sound is original: synthesized in numpy/scipy by `sfx_gen.py` / `instruments.py`, placed by `sfx.py` / `music.py`, mixed by `mix.py`.
Voice = `voice/voice.wav`, gain only (no EQ, no compression, no pitch).

## Files
| file | content |
|---|---|
| `mix.wav` | final mix, 48 kHz, stereo, 24-bit, 3,212,184 samples = 66.921 s |
| `stem_voice.wav` / `stem_music.wav` / `stem_sfx.wav` | stems at mix gain (they sum to the mix before the master limiter) |

## Master loudness (own BS.1770-4 meter)
- Integrated **-14.0 LUFS**, true peak **-1.2 dBTP**, LRA 2.9 LU, max momentary -8.4 LUFS, max short-term -11.9 LUFS
- Stems: voice -13.6 LUFS, music -24.4 LUFS, sfx -31.1 LUFS (voice gain +7.34 dB, same gain on every stem)
- Master limiter (4x oversampled look-ahead, ceiling -1.2 dBTP): max gain reduction 5.03 dB, active (>0.1 dB) on 17.86 % of samples, >0.5 dB on 9.28 %

ffmpeg ebur128 cross-check:
```
Summary:
  Integrated loudness:
    I:         -14.0 LUFS
    Threshold: -24.2 LUFS
  Loudness range:
    LRA:         2.9 LU
    Threshold: -34.2 LUFS
    LRA low:   -15.6 LUFS
    LRA high:  -12.8 LUFS
  True peak:
    Peak:       -1.2 dBFS
```

## Voice on top: per-section loudness (LUFS, integrated per stem, at mix gain)
bed = music + sfx. margin = voice - bed (integrated over the section). speech median / p10 = median and 10th percentile of the 400 ms momentary margin (voice - bed) over windows centred on spoken words.

| section (shots) | time s | voice | music | sfx | bed | margin LU | speech median LU | speech p10 LU |
|---|---|---|---|---|---|---|---|---|
| hook | 0.00-5.97 | -12.9 | -22.4 | -43.0 | -22.4 | 9.5 | 9.9 | 6.2 |
| setting | 5.97-11.08 | -12.5 | -23.0 | -30.7 | -22.8 | 10.2 | 9.9 | 4.2 |
| action | 11.08-22.75 | -13.0 | -23.0 | -35.0 | -22.8 | 9.8 | 11.7 | 6.0 |
| burst (dropout) | 22.75-36.50 | -13.3 | -24.7 | -28.8 | -24.4 | 11.1 | 10.5 | 5.1 |
| return | 36.50-46.71 | -14.1 | -26.1 | -37.9 | -25.8 | 11.7 | 11.2 | 6.1 |
| bowl | 46.71-51.82 | -14.3 | -25.8 | -30.3 | -24.9 | 10.6 | 10.9 | 1.7 |
| consequence | 51.82-63.13 | -14.8 | -25.3 | -42.9 | -25.2 | 10.4 | 12.8 | 7.1 |
| callback | 63.13-66.92 | -15.5 | - | -32.7 | -32.7 | 17.3 | 17.3 | 13.0 |

## Music map (original march, Bb major, 120 bpm: quarter note = footfall)
Music target per section, LU under the voice (after a -3 dB speech duck keyed from words.json): hook -9.5, setting -10.5, action -10.0, return -12.0, bowl -11.5, consequence -10.5, callback -11.0. Applied section gains (dB): hook -12.5, setting -8.1, action -8.6, return -11.4, bowl -10.1, consequence -11.1, callback +0.0, dropout -8.6.

Rides (music only, dB): 5.40-5.90 s -3.0, 22.20-22.70 s -4.0, 62.60-63.10 s -3.0 - so quiet sentence-final words stay on top and the band blooms in the gaps after them.

| time s | frame | music |
|---|---|---|
| 0.00 | 0 | hook: theme A1-A2 tutti, 7 whistlers, tuba/after-beats/snare; snare fill 3.0-3.95 under 'killed eight people.' |
| 6.90 | 207 | setting: theme A1-A2 light (glock + fife, tuba on 1/3, horns on 2/4, light snare) |
| 8.40 | 252 | full band: theme A3-A4 (cymbal) under the great vat holding thousands of barrels of porter |
| 16.00 | 480 | action: soft oompah as Crick watches the hoop, snare roll crescendo into the dead stop |
| 18.10 | 543 | DEAD STOP on the burst - music silent through the burst, the wave and the deadpan |
| 42.35 | 1270 | warm return: pad Bb - Eb/Bb - Bb - F7, soft low brass, vibes on 'Luckily, the brewery survived...' |
| 54.50 | 1635 | balloon: music-box theme A1 over the balloon analogy |
| 57.00 | 1710 | consequence: march returns soft, 6 whistlers, theme A1-A2 |
| 63.40 | 1902 | callback: relaxed swung version, laid-back vibes melody, walking pizzicato bass, brushes |
| 67.20 | 2016 | final Bb chord on 'drowned in beer', rings out, faded to silence at 67.60 |

## SFX events
Level convention: every EVENT has a naive level (LU vs the voice stem, as the event's max momentary loudness); applied = naive - 6 dB (standard mix rule) + distance/intensity offsets. BEDS are integrated loudness, not reduced. 'mix LUFS' = the event's max momentary loudness in the final mix (voice stem = -13.6 LUFS integrated).

| # | time s | frame | cue | what | naive LU | applied LU | mix LUFS | pan |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.000 | 0.0 | amb_farm (bed, integrated) | cyclone coast air: wind, sea, distant gulls (hook-setting) | -29 | -29.0 | -42.6 | +0.00 |
| 2 | 5.970 | 179.1 | family_murmur | passengers and pearlers murmur at the jetty | -10 | -16.0 | -29.7 | +0.00 |
| 3 | 16.510 | 495.3 | warning_clank | departure: gangway and hull clank | -7 | -13.0 | -26.6 | +0.00 |
| 4 | 22.750 | 682.5 | amb_blast (bed, integrated) | cyclone wind and sea rumble bed (storm-search) | -18 | -18.0 | -31.6 | +0.00 |
| 5 | 22.750 | 682.5 | fall_whistle | both ships meet mountainous seas whoosh | -6 | -12.0 | -25.6 | +0.00 |
| 6 | 28.085 | 842.6 | impact_boom | funnel impact boom, then quiet | -12 | -18.0 | -31.6 | +0.00 |
| 7 | 28.085 | 842.6 | release_clank | Bullarra funnel torn away in the cyclone | -10 | -16.0 | -29.6 | +0.00 |
| 8 | 30.080 | 902.4 | exploded_hit | never arrived: heavy sea and hull groan | -6 | -12.0 | -25.6 | +0.00 |
| 9 | 31.580 | 947.4 | house_wreck | wreckage in heavy sea | -5 | -11.0 | -24.6 | +0.00 |
| 10 | 32.040 | 961.2 | doors_smash | searchers find door, cushion and boards: hushed sea | -5 | -11.0 | -24.6 | +0.00 |
| 11 | 36.500 | 1095.0 | amb_farm2 (bed, integrated) | quiet sea returns (luckily-analogy-memorial) | -30 | -30.0 | -43.6 | +0.00 |
| 12 | 42.740 | 1282.2 | squeeze_creak | ballast tank water sloshes and creaks | -9 | -15.0 | -28.6 | +0.00 |
| 13 | 44.550 | 1336.5 | hands_strain | sloshing water rushes sideways whoosh | -10 | -16.0 | -29.6 | +0.00 |
| 14 | 46.710 | 1401.3 | cat_bell | half-full bottle clink in the car | -16 | -22.0 | -35.6 | +0.20 |
| 15 | 46.710 | 1401.3 | empty_swell | bottle water swell | -10 | -16.0 | -29.6 | +0.00 |
| 16 | 49.600 | 1488.0 | empty_pop | bottle settling soft pop | -5 | -11.0 | -24.6 | +0.00 |
| 17 | 51.820 | 1554.6 | survived_clank | storm signal / court quiet clanks | -11 | -17.0 | -30.6 | +0.00 |
| 18 | 63.130 | 1893.9 | chickens_gone | hushed memorial murmur | -13 | -19.0 | -32.9 | +0.00 |
| 19 | 63.130 | 1893.9 | crater_steps | footsteps by the exhibition memorial | -16 | -22.0 | -35.6 | +0.00 |
| 20 | 63.930 | 1917.9 | theatre_step | quiet footstep 2/3 by the memorial | -16 | -22.0 | -35.6 | +0.20 |
| 21 | 64.730 | 1941.9 | theatre_step | quiet footstep 3/3 by the memorial | -16 | -22.0 | -35.6 | +0.00 |
| 22 | 66.020 | 1980.6 | final_chime | soft triangle chime on the final chord | -12 | -18.0 | -31.6 | +0.30 |
