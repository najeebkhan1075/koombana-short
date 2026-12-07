# SS Koombana picture/sound timeline. DUR is the measured
# voice.wav duration; every beat is anchored to words.json (sentence-by-sentence
# estimated timings) and sentences.json (exact sentence starts).
import json
import os
import wave

FPS = 30
_HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(_HERE)
VOICE = os.path.join(ROOT, "voice", "voice.wav")


def _voice_dur():
    with wave.open(VOICE, "rb") as w:
        return w.getnframes() / w.getframerate()


DUR = _voice_dur()                       # 67.599 s (measured)
TOTAL = int(round(DUR * FPS))
fr = lambda f: f / FPS

WORDS = json.load(open(os.path.join(ROOT, "voice", "words.json"), encoding="utf-8"))


def word_start(word, occurrence=0):
    """start time of the n-th occurrence of a word in words.json"""
    hits = [w for w in WORDS if w["word"] == word]
    return float(hits[occurrence]["start"])


def word_end(word, occurrence=0):
    hits = [w for w in WORDS if w["word"] == word]
    return float(hits[occurrence]["end"])


# sentence starts (exact, from sentences.json) -- the reliable anchors
SENT = {0: 0.0, 1: 5.97, 2: 11.08, 3: 16.51, 4: 20.76, 5: 22.75, 6: 25.74, 7: 30.08, 8: 32.04, 9: 36.50, 10: 39.80, 11: 42.74, 12: 46.71, 13: 51.82, 14: 57.50, 15: 63.13}

# ---- anchors from the narration (words.json / sentences.json) ----
# Legacy names kept so music.py / sfx.py / mix.py need no structural changes.
HOOK_END = SENT[1]                       # setting: pride of the run
SETTING_END = SENT[2]                    # snow blinded the canal
HOOP = SENT[3]
SLIP = SENT[3]                           # kept everyone aboard
BURST_SENT = 28.085                     # Bullarra funnel lost
BURST = 28.085
NOWARN = SENT[5]
BLAST = SENT[7]                         # storm lifts her off the reef
WALL = SENT[7] + 1.5
GALLONS = SENT[8]                       # all 343 lost (quiet)
WAVE = SENT[5]                           # rescue vessels gather
TEA = SENT[12]                            # toy boat
WAKE = SENT[15]
SNAP = 28.085                            # grounding impact
DIED2 = SENT[13]
LUCKILY = SENT[9]
UNLUCKY = SENT[10]
VAT = SENT[11]
HOOPS = SENT[12]
STRAIN = 44.55                         # wind and tide tearing
BALLOON = SENT[12]                        # bathtub analogy
POP = 49.6                            # wave lifts it sideways
AFTER = SENT[13]                         # reef light placed
CENTURY = SENT[14]
THEATRE = SENT[15]                       # foremast / memorial
STILL = SENT[15]                         # dog reached shore
END = DUR

# music dropout: silent from the cyclone through the never-arrived search,
# returning at "Luckily" (deadpan double line).
QUAKE = SENT[5]
DROPOUT_START = QUAKE
RETURN = LUCKILY
CRASH = SNAP
BOWL_ANALOGY = BALLOON
LAKE = THEATRE

# music sections (name, start, end) — also the mix level-automation sections.
# "action" is the 2 s build into the burst (snare roll into the dead stop);
# the burst itself is the dropout.
SECTIONS = [
    ("hook", 0.0, HOOK_END),
    ("setting", HOOK_END, SETTING_END),
    ("action", SETTING_END, QUAKE),
    ("dropout", QUAKE, RETURN),
    ("return", RETURN, BOWL_ANALOGY),
    ("bowl", BOWL_ANALOGY, AFTER),
    ("consequence", AFTER, LAKE),
    ("callback", LAKE, DUR),
]


def words(path):
    return json.load(open(path, encoding="utf-8"))
