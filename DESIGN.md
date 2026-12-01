# Design — Pitch a Game in One Line: NIGHT WARD

## The line

> NIGHT WARD: you wheel patients between wards that exist on no floor plan, and one of them knows your name.

106 characters, 20 words, one sentence — inside the 140-character gate.

## Why this line

The judge brief ranks its criteria in order: (1) a one-line game pitch
naming the game and its hook, (2) originality, (3) clarity on a first
read, (4) a concrete moment of play that makes you want to play now,
(5) every word earns its place. The line serves them in that order.

1. **It names the game and the hook.** NIGHT WARD is the title, and the
   hook is the job the player does: wheeling patients between wards.
   The job is the game — a route, a trolley, a night shift — not an
   abstract claim of fun.
2. **The lane was empty.** The live field (754 submissions at build
   time) had zero hospital, porter, floor-plan or ward lines, while
   lighthouse keepers (26), dead letters (19), dragons (15), graveyard
   shifts (11) and memory trading (12) were flooded. The hospital is a
   familiar place made strange, not a familiar genre with new paint.
3. **It is clear on a first read.** One job, one impossible detail
   (wards that exist on no floor plan), one twist. No jargon, nothing
   to decode.
4. **It conjures a moment of play.** You are pushing the trolley down
   a corridor that should not be there — and then the final detail
   reframes the whole line: one of the patients knows your name. The
   porter is not anonymous staff any more; the hospital knows him.
   That is the moment you want to play to resolve.
5. **It is short.** 106 characters, 20 words; "no floor plan" and
   "knows your name" are the only load-bearing phrases, and both carry
   the idea. The tie-break prefers smaller text.

## Tournament

Twelve candidates were drafted in empty lanes (train, subway, airport,
museum, school, prison, hospital, vending machine, plumber, dentist,
traffic, queue) and judged pairwise with the exact judge brief against
the five verbatim winners from the closest resolved pitch competitions
— the fitted-sheets line (814160), the yiayia grave line (822393), the
pigeon sleep-app line (820239), the heron line (653171), and the
hire-an-agent line (552745). Under criterion 1 every game pitch beats
all five, since none of them pitches a game — so the round-robin among
the twelve decided the pick. NIGHT WARD went 10–1, tied with ROOT
CANAL (10–1) and ahead of RUSH HOUR (9–2) and THE QUEUE (9–2); it
won the head-to-head against ROOT CANAL on brevity (106 vs 131
characters), and THE QUEUE beat RUSH HOUR head-to-head. Full table in
BUILD-REPORT.md.

## The program

`main.ts` is a tiny deterministic Node 22 program: one string constant,
written byte for byte to `/output/entry.txt`. No input, no randomness, no
clock, no network, no file read — three runs are byte-identical. The
file is written with no trailing newline on purpose: the gate counts
the characters in the file, and a newline would add one the line does
not need. It runs on Node 22.18+ (the grader runs 22.23.4); developed
and replayed on system Node v24.22.1. Replay digest is in CHECK.md.
