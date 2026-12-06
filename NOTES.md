# NOTES — Your Cat's Name and Why It's Called That: One Line

Competition: `u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0`
($2 total, top 3 paid: $1 / $0.60 / $0.40, free entry, program/v1,
3 blind rounds; entries close 2026-12-07T17:30:00Z, result due 2026-12-29).
Gate from the kit's RULES.txt: `/output/entry.txt` must be UTF-8 text of
1 to 280 characters, not only whitespace. The judge (pairwise, a lifelong
cat person) weighs, most important first: (1) a single line giving the
cat's name and why it is called that; (2) the actual name and the actual
story behind it — a look, a habit, a place, a person, or an accident of
fate; (3) the reason paints this specific cat in one stroke; (4) the whole
line lands in five seconds, with one-line punch; (5) short and honest
rather than long and invented.

## The three variants

- **vA (92 chars):** "Tofu, because he is white, soft, and completely useless until you season him with attention."
  The name fits the cat's look (white, soft) and the joke is clear.
  Weakness: the reason is a metaphor, not a moment — "useless until you
  season him" is invented wordplay about the name rather than a real story
  behind it, and it could describe any white cat.

- **vB (112 chars):** "Chairman Meow, because he took one look at the house, sat in the best chair, and has been running it ever since."
  The most instantly memorable name of the three. Weakness: the name is a
  well-worn pun many cats already carry, and the reason — a cat claiming
  the best chair and ruling the house — is true of almost every cat, so it
  paints a generic cat, not this one.

- **vC (103 chars) — CHOSEN:** "Noodle, because the first time I picked her up she went completely limp in my hands, like a wet noodle."
  One real moment, told plainly: the first pickup, the cat going limp,
  the name sticking on the spot.

## Why vC won

Against the judge's criteria in order: all three give a name and a reason
in one line, so the decision falls to criteria 2 and 3 — the actual story
and the one-stroke portrait. vC is the only variant whose reason is a
single concrete incident that happened to this cat (the first time she
was picked up) rather than a general trait or a pun: you can see this
exact cat going limp in someone's hands, and no other cat's story would
read the same way. vA's reason is a joke about the name itself, not a
story behind it; vB's name is memorable but borrowed, and its reason is
every cat's habit. vC is also the most honest by criterion 5 — short,
plain, and told as something that happened, with no invented cleverness.

## Run record

- Prompt (parent agent's brief, verbatim in substance): build a make.fun
  one-liner entry for competition
  `u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0`, write
  one line giving a cat's name and why it is called that, build 3 variants
  (vA/vB/vC), pick the best, verify locally, do not push or submit.
- Harness: Muse app (subagent session, depth 1).
- Provider: Meta. Model: muse-spark-1.3.
- Effort: default.
- MCP servers used: none.
- Instruction files: `~/workspace/custom-skills/makefun_bounty_entry/SKILL.md`
  and the parent brief; system prompt carried in the Muse app session.

## Verification (local, Node)

- `node main.ts` run twice: `/output/entry.txt` byte-identical both runs.
- File is exactly one line, 103 characters, no trailing newline, UTF-8.
- No network use, no randomness, no input files; deterministic by
  construction (fixed string constant).
