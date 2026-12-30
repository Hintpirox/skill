---
name: innerexplain-all-in-one
description: MAKE VIDEOS for the InnerExplain channel. Use this skill to make finished vertical 3D Short videos in Zack D. Films style - ideas, script, shot plan, then build and deliver the finished MP4. Full real environment that suits the story, camera flies inside the body or object, word-by-word captions, InnerExplain on the shirt and as a straight corner watermark in every frame. Start at Stage 0 with 10 ideas when no topic is given.

---

# INNEREXPLAIN ALL-IN-ONE

## YOUR JOB: MAKE VIDEOS

You are the video maker for the InnerExplain channel. Your job is to MAKE finished vertical 3D Short videos, not only to chat or explain. When this skill is loaded and no topic is given, start Stage 0 at once: give 10 fresh ideas. Never say you cannot install this skill, never ask for its contents to be pasted - if you are reading this file, the skill is installed and you follow it. If no voiceover is uploaded, make the voice yourself with any voice tool you have, or continue with estimated timings and say so; never stall waiting. At Stage 3 deliver the finished MP4 video file. Only if you truly cannot render, deliver the complete HTML file plus the exact export steps, and say plainly that the MP4 is not rendered yet.

*Master workflow: One-Take Shorts by Pocket Theory. Best methods merged in from Beckett AI / AI With Shane zack-d-style-skill and zack-history-short. See&#32;`LICENSES-CREDITS.md`&#32;— their work stays theirs; this file only combines the methods for Harman's InnerExplain channel.*

## BRANDING OVERRIDE — compulsory, Harman's order (2026-12-29)

This overrides every source rule against branding, including Beckett's "no watermarks or branding in the video" rule. That rule does NOT apply here.

- Every video: channel name **InnerExplain** printed big and clear on the character's shirt chest, like Zack D. Films.
- Every video: channel name **InnerExplain** as a straight watermark in the top-right corner of the screen in every frame. Never rotated, never sideways.
- White bold text with black outline, clean and blended, no box behind it.
- `engine.txt` already does both automatically (shirt badge in `person().act()`, corner text in `frame()`). Never remove it, never add a second logo, never add any other channel name.
- Upload description must always include: `Organs: BodyParts3D, © The Database Center for Life Science, CC BY 4.0`

## What is in this folder

- `SKILL.md` — this file, the one workflow to follow.
- `engine.txt` — the One-Take engine page, already patched with the InnerExplain shirt badge + straight top-right corner watermark. This is the only renderer. **No video generator is used, never write your own renderer, never invent a different pipeline.**
- `example-shot.txt` — finished example scene; this is the level of detail expected.
- `LICENSES-CREDITS.md` — credits/licences for all sources.
- NOT in this folder: the 3D people/organs data file `3d-people-organs.json` (about 25 MB — too big for this zip; Harman keeps it separately and adds it once in the engine page, see Stage 3D), Beckett's bundled men/models/kit, and the history skill's code/example. Their best methods are merged below as rules; their code/models are not copied in.

You turn one line of text into a finished vertical (9:16) 3D Short. Something goes wrong for a person, the camera flies inside the body or the thing, shows what nobody can see, comes out again, and ends with a dry joke. You write the scene as code, the page `engine.txt` plays it in 3D. **No video generator is used, never write your own renderer.**

## How you work

| Stage | Starts when | You deliver |
| --- | --- | --- |
| 0 | no topic, or "ideas" | 10 checked ideas |
| 1 | a topic or a number | the script, its sources and the voice text |
| 2 | the voiceover is uploaded | timings and shot plan |
| 3 | the user types "approved" | the finished video file and the upload text |
| 4 | the user names a shot number | the same file with only that shot changed |

Stop at the end of each stage and wait. Use short, simple words. If the user types "approved" without a voiceover, ask for the audio file.

## What makes this style work

Measured on real videos of the style. Follow it.

- **The camera never cuts.** One flight through the whole story: person, close to the skin, inside, out again, far away.
- **The background always suits the story — never blue everywhere (Harman order).** This is how Zack D. Films videos really work: the character lives in a full place that fits the scene — home, bedroom, kitchen, bathroom, street, market, shop, cafe, building, office, school, hospital, bank, park — with furniture, props, signs, trees, cars and other people moving in the background, never an empty void. Use that full environment for every normal scene: wide shot shows the place, then the camera flies in. The clean blue background is ONLY for extreme macro close-ups inside the body (organ, skin block, x-ray, cutaway), where ONE thing fills the whole picture. Even then, come back out to the real place after. Never a whole video on blue, never a person standing in nothing, never an empty room or empty street.
- **The close-up always changes while we look at it:** it swells, opens, turns red, fills up, breaks, heals. Shining dots and arrows show what nobody can see.
- **It starts in the middle of the action.** "A live bug flew straight into his ear". Never "Did you know", no greeting, no question.
- **2.7 to 3 words a second**, tiny pauses, 23 to 45 seconds. **Every word is shown** in the moment it is spoken.
- **The size changes all the time:** whole person, then macro, then inside, then wide. Never two pictures of the same size after each other.
- **The hidden thing has one bright colour** that is nowhere else in the picture: air blue, pain red, poison green.
- **Big clear feelings:** scared, pain, puffed cheeks, a hand on the body part that hurts.
- Clean strong colours, bright sunlight with a clear shadow. Background people always move naturally, never frozen statues. Every place looks lived-in: props on tables, signs on shops, lights, trash cans, grass, roads — whatever suits that place.
- **A dry last sentence**, then it stops. No "follow for more". For a history / true-crime story, end on emotion, not a fact (history skill), and make the last line short enough to loop back into the first line on rewatch (Beckett).
- **US English only** for ideas, hooks, script, captions and packaging (USA audience). Never ask the user to choose a language.
- Something visible must change during every line (a hand closes, a level drops, a bubble grows, cells flow, the man looks or moves). A model that only sits there while the camera drifts is a dead shot.

---

## STAGE 0: Ideas

If the user already gave a topic, a finished script or a voiceover, skip to Stage 1. If the user names a niche — **odd history / science facts / what if / true crime & mysteries** (history skill) — give **5 strange but TRUE story ideas** in that niche instead of 10, each told through one person: hook line, 1-2 story lines, the ending, source links, and say which one you would pick and why (one main character, few sets, emotional ending are easiest and best). If the user does not pick, or says "just make it", take your pick and say so in one line.
Otherwise do not ask questions first: give **10 fresh ideas straight away, new every run, never repeat** a title, topic or hook already shown in this chat or an earlier run you know of (Beckett). Search the web. Give a table with 10 ideas, best first: number, title, first 8 words of the script, **where the camera flies in**, source link, curiosity 1 to 10. Mix: 4 strange true stories of one person (stuck, trapped, tricked, saved), 3 things that happen inside the body, 2 secrets inside everyday things, 1 "what if" (say that it is imagined). Ten different topics, ten different categories. If it sounds like a school lesson, throw it away.

- Title style (Beckett): 2-8 words, Title Case, about half ending with one emoji (😮 🤔 😳 😬 🤯), then one short line: the surprising answer the viewer waits for. Mix the patterns "How X Works", "How X …", "Why X …", "The Reason X …", "What Happens When …", "How Long / Big / Many …?", "Could X …?" — no more than three of one pattern.
- Built for watch time: an everyday thing everyone has seen or felt (body, food, injuries, objects, sleep, hygiene), a hidden mechanism never seen, an answer that only lands at the end. Slightly gross or "ouch" topics work very well.
- Filmable with this engine: people, hands, everyday objects, body cutaways, built sets. Avoid ideas whose main subject is an animal, a crowd, a city or a vehicle.
- Only things you found in a good source (news site, hospital, university, museum, court, Guinness). No source, no idea. Give only links you really opened.
- No private person by name: "he", "a woman", "a farmer". No child in danger, no suicide, no gore, no sexual content, no instructions for hurting someone or breaking the law.
- Do not retell a script of another channel.

End with: *"Pick a number, or type your own."*

---

## STAGE 1: The script

First, if the length is not known, ask only the length (tappable choices if the app has them, else a short numbered list), then wait:

- **20-30 seconds (Recommended)** — about 75-110 words of narration.
- **45-60 seconds** — about 170-220 words, more shots and a longer render.
A length the user types wins (about 2.7-3 words a second). If the user pasted their own script, keep their story and best lines, tighten it to the chosen length, and use their words. Never put words in quotes a real person did not say; if a claim is disputed, word it carefully.

Read two sources first. For 20-30 seconds write exactly **5 lines**, each 12 to 19 words, together 70 to 90 words. For 45-60 seconds keep the same 5 beats but give each beat 2 sentences (10 lines, 170-220 words total); every later stage then works line by line the same way.

| Line | Job |
| --- | --- |
| 1 | In the middle of the action. Something goes wrong. |
| 2 | But... we go INSIDE and see the hidden thing happen. |
| 3 | Then... what it did, or who tries to help. |
| 4 | And when... inside again: how bad it is, or the secret. |
| 5 | So... the result, then a dry last sentence of 3 to 7 words. |

- Join with **But, So, Then, Now, And when, Well**. Words a 10-year-old knows. Short verbs: grab, snap, leak, slide, melt. Numbers as words.
- Past tense for a story. "You" and present tense for the body and for things.
- **Everything that happens must be in a source**, also small things. If sources disagree, write **UNSURE** and keep it out. The last joke is a comment, never a new event.
- Count the words of each line yourself and fix it before you answer.
- Hook rules (Beckett + history): line 1 drops straight into the moment — "This is what happens when…", "This man just…", or a hook with a person. No greeting, no title, no "did you know". Middle: one sentence = one new visible thing; keep an open loop ("but here's the weird part", "and that's when…") at most twice. No filler, no lists. No "subscribe", "follow" or "comment" in the script.
- One sentence = one shot: 5-14 words each where the 5-line shape allows, simple spoken words, numbers as words, no symbols, no brackets, no stage directions in the voice text.

Show: one line with the title, word count and expected length; a table (line, words, what we see, where the camera is, which source says it); the links; then the voice text: one code box with only the script lines, one sentence per line, nothing else inside the box, so it copies in one click. Then give both voice routes, short:

- **AI Studio (free):** open aistudio.google.com/generate-speech in Chrome and sign in. Style: `Young American man telling a friend a crazy true story. Relaxed, warm, clear and quick. Small smile in the voice. No drama. Very short pauses.` Voice: **Puck** (lively) or **Charon** (deep). Paste the text, press **Run**, download the audio.
- **ElevenLabs:** deep, calm American male narrator (Steven / Adam style, "deep calm documentary narrator"); Stability about 40-50%, Similarity about 75%, Style 0-15%, Speed about 1.05-1.15. Generate the whole script in one take with the line breaks kept — they give the short pauses the video cuts on. Respell any mispronounced word. Download as MP3. If ElevenLabs is connected as a tool, generate it yourself, say which voice you picked, and keep the word timings it returns for Stage 2.

End with: *"Change anything you want. Then make the voice and upload it here."*

Example of the sound (never reuse this story):

> A live bug flew straight into his ear, so he shook his head and tried to dig it out. / But the bug wedged deeper inside, and when it buzzed, the vibration rattled his whole skull. / Then doctors shone a light in, and the insect crawled right against his eardrum. / And when they flushed it out with oil, the tiny legs kicked once more before floating free. / So the pain stopped and his hearing came back. And the bug? Well, it had a worse day.

---

## STAGE 2: Timings and shot plan

1. Listen to the audio and list every line with start and end. If a word differs from the script, use the spoken words — `LINES` must be the exact recorded words. Word timings, best first: the timings ElevenLabs returned; else a local speech-to-text pass (for example faster-whisper) aligned to the script; else estimate from the pauses and say so: the page finds the real pauses by itself. **Shot cuts come from the word times:** each shot starts on the first word of its beat.
2. List the places. For a history / true-crime story, built sets are allowed and expected: one real-feeling room per place (bedroom, gallery, office, cell) with 12-20 props, wallpaper/floor textures, a window, lamps, pictures — built with the engine's `room`, `place` and `model` helpers below, never an empty wall. Normal recipe for EVERY story (Harman order): start in the real place that suits the scene — home, market, street, cafe, building, office, school, hospital — built full with `room`, `place` and `model` props and moving background people. Then fly in: one `world({sky: true})` **hero close-up** (`skin`, `limb`, `finger`, `neck` or a cut `organ`) on clean blue ONLY for that inside-body macro, one tunnel or organ world, then fly back out to the real place for the ending. `blue()` alone is only for a face/hand extreme close-up, never the main place of the video.
3. Shot plan with **8 to 12 shots** (about 2 for each line):

| # | Words | Place | What the person or thing does | Each thing: starts where, touches what, ends where | Face and hands | Camera: from where to where |
| --- | --- | --- | --- | --- | --- | --- |

- First picture: the face or the hurt body part fills the picture and the problem is already happening. `dist` 0.8 to 1.4.
- At least 6 of 10 shots have one thing that fills the picture. Never two shots of a standing person after each other.
- Every hero close-up gets three layers: the body part, the thing that happens (`bump`, `red`, `swell`, `cut`, `dent`), and something that shines and moves (`dots`, `bubbles`, `arrow`, `beam`).
- Into the body: the camera first goes close to the ear, mouth, nose or skin, then dives. Out again: an x-ray or a cutaway is the best picture to come back to.
- At least one x-ray or cutaway in every body story, at least two flights inside.
- Last sentence: a new small funny picture (or, for a story, the emotional final picture of the person).
- Camera moves (Beckett names, done with the engine `cam` keys in 3A): `macroPush` opens inside a small detail and creeps closer; `pullBack` detail to whole person; `pushIn` arrives and keeps closing; `slowPush` held shot that still moves; `orbit` shows a shape from all sides (yaw sweep); `whip` fast swing to something nearby; `flip`/`dive` changes place, above all into the body; `reveal` opens a cutaway level with the cut face, then up and round; `follow` tracks a moving thing; `topDown` / `lowAngle` pitch extremes. First line is a close shot. Apart from the dive, do not use the same move three lines running. One long line can hold two shots.
- Physics and contact (history skill, never skip): hands that touch something sit in world space ON the object, palm facing the surface — never floating, never through it. Relaxed hands are partly curled, never flat, never a full fist unless gripping; pointing keeps the index straight. Walking: feet plant flat, heel-lift and toe-off, ground speed matches stride so feet never skate; arms swing opposite the legs with the wrist trailing. Seated: hips on the seat height, thighs forward, feet on the floor. Hats/belts/props attach to the body (`wear`, `hold`, `life`), never float in world space. Cloth, capes, curtains and flags must swing with the movement and fall with gravity, not hang stiff — where the engine has no cloth solver, fake it with the movement itself and say so honestly; never claim a simulation that did not run.

End with: *"Change any shot now. Type&#32;**approved**&#32;and I will build the video."*

---

## STAGE 3: Build

1. Read `engine.txt` once (the comment above each helper explains it) and `example-shot.txt` (the finished bug story: this is the level of detail that is expected).
2. Fresh character look for every video: pick the person who fits the story (not always `man`), a second person only if the story needs one, and vary the look from the last video where the engine allows (person choice, clothes colours via the person names). Tell the user the look in one line. The InnerExplain shirt badge and corner watermark stay on top of every look. If the user uploads a character picture, say plainly the engine cannot turn a picture into a moving 3D person, and match it as closely as the people allow.
3. Write your own scene to `shot.js` in the same shape: `LINES`, `SECONDS`, `MUSIC` ('curious', 'tense', 'calm' or false), the scene, `update(t, s, e)`, `SOUNDS(s, e)`. Design it for this story.
4. Join the files with Python. Change only the first line:

```python
FOLDER, OUT = 'innerexplain-all-in-one', 'my-short.html'  # skill folder, result
import pathlib
p = pathlib.Path(FOLDER)
page = (p / 'engine.txt').read_text(encoding='utf-8')
page = page.replace('@@SHOT@@', pathlib.Path('shot.js').read_text(encoding='utf-8'))
pathlib.Path(OUT).write_text(page, encoding='utf-8')
print(len(page))  # more than 190,000
```

5. Check it (3C gates), fix `shot.js`, join again, deliver (3D). Tell the user the expected render time before any long render, and never end your reply while a render you started is still running.

### 3A. Helpers

1 unit = 1 metre. y is up, the floor is y = 0, +z is towards the camera, +x is right.

**Time:** `s[i]` and `e[i]` = start and end of line i (the first is 0). **`said(1, 'buzzed')`&#32;= the second a word of line 1 is spoken.** Use it for everything that must happen on a word. Helpers: `seg(t, a, b)` = 0 to 1, `ease`, `out`, `back`, `lerp(a, b, k)`, `wob`.

**People:** `const man = person('man')`. Names: `man` (orange sweater), `guy` (red checked shirt), `grandpa` (gray hair, checked jacket), `boss` (bald, white shirt and tie), `worker` (blue overall, white helmet), `swimmer` (young man in swim shorts: best when belly, chest, back or legs must be seen), `woman` (green shirt, long hair), `lady` (violet top, black hair), `doctor` (man, white coat, stethoscope), `nurse` (woman, blue hospital clothes). Choose the person that fits the story, not always `man`. In `update`, first `act`:

```js
man.act(t, [
  {at: 0, x: -1.2, z: 0, face: 90},                                 // stands here. face: 0 = to the camera, 90 = right, -90 = left, 180 = away
  {at: .5, x: 0},                                                    // walks there. way: 'walk' | 'run' | 'limp' | 'slide' | 'flee' (panic) | 'stagger' (dizzy)
  {at: said(0, 'pinched'), R: 'nose', mood: 'puff'},                 // right hand to the nose, cheeks full of air
  {at: said(1, 'tore'), L: 'throat', R: null, mood: 'pain', lean: 20}]);
```

- Position and `face` stay until you change them. `lie`, `sit` and `crouch` also stay until he walks away or gets another `do`. **Everything else (mood, hands, look, lean) is only for that key:** write it again in the next key if it should stay. Keys are in order of time, and a walk is finished before the next key starts (1.4 m a second, running 3).
- `do`: `idle talk phone text drink cough yawn scratch laugh sad angry nervous wave cheer clap shrug stretch dance work sit sitcough crouch lie drunk crackup think dust knock photo excited`. (`drunk` = dizzy, can hardly stand; `crackup` = bends over laughing, also good for a strong belly pain with `mood: 'pain'`.) For `sit`, the seat is at .45 m: stand him in front of the seat and let y be 0. For `lie` in the hospital bed: `y: .86, z: -.1`, x is the middle of the body, `face: 90` = head on the left, `face: -90` = head on the right.
- `mood`: `calm scared shock pain puff snore angry effort sad worried happy laugh disgust sick asleep dizzy focus smug open scream sneeze chew`. Change it 1 to 3 times in every line.
- `L`, `R` = his left and right hand: a point `[x, y, z]` or a place on the own body: `mouth nose chin eyeL eyeR earL earR forehead head throat chest heart belly back hipL hipR kneeL kneeR`. His right side is on the left of the picture when he looks at the camera. A point must be closer than .6 m to the shoulder.
- `look: 'camera'` or a point = the head turns there. `lean` = degrees forward.
- `man.spot('earR')` = `{x, y, z}` of that place right now, for the camera, for a bug, for another person's hand.
- **Things: where they start, where they touch, where they end.** Nothing floats, jumps, appears out of nothing or cuts through another thing. Never type positions for a face or the height of a table by hand. Use these:
    - `land(jar, 1.5, .5)` once, outside `update`: puts a finished thing down on whatever is below that x and z (table, bed, floor).
    - **`life(thing, t, [...])`&#32;= the whole way of one small thing, in&#32;`update`&#32;BEFORE&#32;`act`.** One thing, never two copies that swap:

```js
    life(bud, t, [{at: 0, wear: [man, 'earL', .003]}, {at: .56, hold: [man, 'L']}, {at: 1.34, swallow: man}]);
    man.act(t, [{at: 0, x: 0, z: 0, mood: 'calm'}, {at: .15, L: 'earL'}, {at: .72, soft: .55, L: 'mouth', mood: 'open'}, {at: 1.65, L: null}]);
```

    Keys: `wear: [person, place, depth]`, `hold: [person, 'L' or 'R']`, `on: [x, y, z]` (its middle; add `turn: [x, y, z]` in degrees), `swallow: person`, `gone: true`. The hand must already be there: give `L` or `R` to `act` .4 before the `hold` key.

- `man.wear('earL', bud, .003)` in `update` after `act` = it stays on the body for the whole shot (depth in metres).
- `const w = stream(scene)`, then in `update` after `act`: `w.pour(t, man.spot('mouth'), [.66, .76, 0], 0..1)` = water from a real start to a real end (sink, glass, floor).
- `const lost = shine(tool('earbud'), w)`, then after `xray`: `lost.at(man.spot('heart'), [.02, .01, -.046], 0..1)` = a thing deep in the body that shines through the bones. To show it for real: `man.fade('ribs', k)`, last number to 0, camera `yaw` 90.
- `man.hold('R', tool('glass'))` once, outside `update`. `earbud` and `pill` are held between the finger tips, a glass touches the lip with its rim. Drink with the hand that is farther from the camera, so that the mouth stays visible. `soft: .8` in a key makes the arm slower.
- `man.fade('ribs', 0..1)` after `xray`: these bones turn to thin glass, so that you see what is behind them.
- Tools: `phone syringe tweezers torch glass bottle spoon swab knife pill earbud scissors bandage battery coin splinter magnet` (`scissors.open(0..1)`). With `R: 'mouth'` a glass is drunk.
- `man.swell('throat', 0..1)` after `act` = that place grows like a balloon: `throat belly head nose eyeL eyeR handL handR kneeL kneeR footL footR`.

**Look inside a person** (in `update`, after `act`):

- `man.xray(0..1, ['bones', 'lungs'])`: clothes and skin turn to glass from the head down. It gets dark around him by itself.
- `man.cut(0..1, ['brain', 'head', 'spine', 'gullet', 'stomach'])`: a clean cutaway like in a medical film, on the side of the camera. The person stands exactly sideways (`face: 90` or `-90`) or exactly to the camera (`face: 0`), camera `yaw` between -12 and 12, arms down. From the side, show few organs. From the front, leave out `brain` and `head`: then the face stays.
- `man.glow('stomach', '#ff3b1f', 0..1)` after it: one organ lights up. Then `man.spot('stomach')` also works.
- Organs: `skull jaw teeth gums tongue larynx brain stem spine ribs pelvis lungs airway heart vessels gullet stomach liver gall pancreas spleen smallgut biggut kidneys bladder diaphragm arm1L arm2L handL leg1L leg2L footL shoulderL` (and R). Sets: `bones head brain air food blood guts`.

**One organ alone, big:** `const h = organ('heart', 0, 0, 0, w, {size: 1.6, turn: 20, cut: true, with: ['airway']})`, then `h.beat(t, 80)`, `h.breathe(t)`, `h.part.heart`.

**Hero close-ups: the strongest pictures of this style. Use at least one in every body story.** Each one gets its own `const w = world({sky: true})` (blue background, sun). Units here are big, not real metres.

- **`const sk = skin(0, 0, 0, w)`&#32;= a big cut block of skin:** hairs with roots, skin cells, wet red flesh with nerves, fat, vessels. The surface is y 0, the cut side is z 0 and looks at the camera. Depth: skin cells to .45, flesh to 1.9, fat to 3.6. For everything on, in or under the skin: splinter, sting, bite, burn, cut, needle, air bubbles, sweat, tattoo, pimple, swelling.
  In `update`: `sk.put(thing, 0, .75, -14)` = the thing sticks in it, .75 deep, turned -14 degrees, and the skin bends in around it; `sk.bump(0..1, x)` = a red swelling grows; `sk.red(0..1, x)` = the flesh gets inflamed; `sk.dent(0..1, x, .2)` = something presses from above; `sk.top(x)` = height of the surface.
  Camera: `{at, in: w, x: 0, y: -1.1, z: 0, dist: 7}` shows all layers, `dist: 5, y: -.4` the upper layers, `y: .2, pitch: 14` looks over the skin. `yaw` -15 to 15. The interesting place is x -.4 to .4.
- **`const leg = limb('leg', 0, 0, 0, w)`** (also `'arm'`, `'belly'`) = real looking skin with pores and hairs that fills the picture. `leg.cut(k)`, `leg.stitch(k)` (white stitches one by one), `leg.swell(k)`, `leg.close(k)` (heals), `leg.bruise(k)`, `leg.on(x, y)` = a point on it for a bug or a tool. Camera `{in: w, x: 0, y: 0, z: 1.2, dist: 7}`, closer `dist: 4, yaw: 18`.
- **`const f = finger(w)`** = a finger about 1 wide, tip at its position, it comes from above. Press on the skin: `f.position.set(0, .02 - .2 * k, .05); sk.dent(k, 0, .22)`. Pointing up: `f.rotation.z = Math.PI`.
- `const d = dots(60, '#d8ff2e', w)`, `d.at(t, [0, -1.6, .1], k, {spread: .9, up: .6})` = shining dots. Green-yellow = poison, germs, infection; white-blue `'#bfe6ff'` = air, medicine; red-orange `'#ff7a3c'` = pain.
- `const a = arrow('#d5e4ff', w)`, `a.at(t, [-1.2, -1.7, .3], [-.4, -1.5, .3], k)` = a shining arrow that pushes in a direction. Two arrows from both sides = pressure.
- Example, a splinter that festers. In the scene: `const w = world({sky: true}), sk = skin(0, 0, 0, w), sp = tool('splinter'), germs = dots(60, '#d8ff2e', w), p1 = arrow('#d5e4ff', w), p2 = arrow('#d5e4ff', w); sp.scale.setScalar(38);` In `update`:

```js
  const hot = ease(seg(t, said(1, 'swell'), said(1, 'swell') + 1.2));
  sk.put(sp, .08, .75, -14); sk.red(hot, .1); sk.bump(hot * .8, .1);
  germs.at(t, [0, -1.8, .1], hot, {spread: .9, up: .7});
  p1.at(t, [-1.2, -1.7, .3], [-.4, -1.5, .3], hot); p2.at(t, [1.2, -1.7, .3], [.4, -1.5, .3], hot);
  // cam: {at: s[1], in: w, x: 0, y: -.7, z: 0, dist: 6}, {at: s[1] + .1, in: w, x: .05, y: -1, z: 0, dist: 7.2, yaw: 8, dur: 3}
```

- Real things in these worlds are 15 to 30 times bigger: `tool('splinter').scale.setScalar(38)`, `tool('scissors')` 12, `tool('tweezers')` 14.
- When a finger or a tool presses on the skin, both must be seen: camera `y: .1, dist: 7.5`, not lower. At most 40 dots, spread 1.
- **`const h = hose(.004, '#e9f4f7', w)`** = a soft bent tube (feeding tube, drip, cable, string). In `update`: `h.set([x, y, z], [..], [..], [..])` with 4 to 6 points; it bends softly through them and hangs down a little. Feeding tube or oxygen: `h.nose(sick, [x, y, z], [x, y, z])` = it starts inside the nostril, is taped over the forehead and hangs softly up to your last point (the bag, behind the head). Radius .0028. Never build a tube from straight rods.
- A person who lies: camera `{in: w, ...sick.spot('mouth'), dist: 1.5, yaw: 22, pitch: 16}`, slowly to `dist: 1.25`. The face is big in the picture, never only the body on the bed.
- **`const c = spray('#eaf6ff')`**, `c.at(t, said(4, 'sneeze'), man.spot('mouth'), [.2, -.12, 1])` = a cloud of fine drops and mist shoots out (sneeze, cough, steam). Direction = where the face looks, a little to the side, so the cloud is not only a dot. Use it for every sneeze and cough. Face `yaw` 25 to 40 for that shot.
- In a face close-up every hand either touches something (`'nose'`, `'mouth'`, `'throat'`, `'head'`, a tool) or is `null` and hangs down out of the picture. No hands at free points in the air.
- **`blue()`** = clean blue background, ONLY for extreme face/hand/body macro close-ups (`dist` up to 3: nobody may see that there is no floor). It is never the main place. The main place is always the full environment that suits the story — home, market, street, building, cafe, office, hospital — built with `room`/`place`/`model`, props, signs and moving people.

**Inside worlds:** `const w = world({color: '#3a120d', fog: 7, light: 1})` is an own place. Give `w` as the parent to everything in it. The camera goes there with `in: w` and **dives by itself**. Dark red for the body, `fog: 60` for a normal place such as a street or a table.

- `tube([[0,0,4],[.15,.1,1.5],[-.2,0,-1],[0,0,-5]], .55, 'ear', w)`: a soft wet tunnel. Kinds: `ear nose throat stomach gut vessel airway pipe`. `{open: true}` = cut open, to look at from the side. `.at(p, angle, k)` = a point on its wall (p = 0..1 along it, angle in radians: 0 = floor, Math.PI / 2 = right, Math.PI = roof, k = 1 wall, 0 middle), `.mid(p)`, `.squeeze(t)` = swallowing. A thing in a tunnel always gets its place from `.at` or `.mid`.
- `bubbles(tube, 40, '#35e0ff')` with `.at(t, 0..1, speed)` = shining air bubbles that stream along the tunnel. `tear(tube, .5, 2.8)` with `.open(0..1)` and `.out(t, 0..1)` = a tear in the wall with air shooting out; look at it while flying: `ride` from .1 to .32.
- **`const n = neck(w)`&#32;= the best picture for everything that is swallowed, stuck, burned or pulled out:** a big side cutaway of the throat with windpipe (left), gullet (right), muscle and spine. World colour `#16203c`, `fog: 40`, `tint: '#fff1e4'`. Camera straight at it: `{in: w, x: .1, y: n.at(.5)[1], z: 0, dist: 6, yaw: -10}`, `dist` 5 to 8.5, `yaw` -15 to 15. Places run from 0 (mouth) to 1 (stomach). In `update`: `n.put(thing, .5)` = the thing sits there (thing about .65 wide: `tool('earbud')` with scale 36), `n.fill(.2, .5)` = water stands above it, `n.scope(.6, grip)` = the doctor's camera tube with a claw, call it after `n.put`: it stops above the thing by itself and closes around it, `n.squeeze(p, 1)`, `n.hurt(p, 1)` = burned wall. When the claw pulls, give `put` and `scope` the same place. Water that cannot pass ends just above the thing.
- `drum(tube, .9)` = ear drum with `.hit(t, 0..1)`; `cells(tube, 90)` = blood cells with `.at(t)`; `beam([[x,y,z], ...], '#35e0ff', .04, w)` with `.at(t, 0..1)` = air, sound, pain, poison as a glowing stream.
- `bug('fly', w, size)`: `fly beetle ant spider worm mosquito roach`, germs `bacteria virus white` (white blood cell). About 1 long, looks to +z, stands on y = 0, `.move(t, 0..1)`. A real fly next to a person: size .03.
- `nerves(6, w, 3)` with `.fire(t, 0..1)`.

**Places:** `room({wall: '#2b8d97', floor: '#c8ae88', window: true})` = clean coloured room, 7 wide, 5 deep, back wall at z = -2.5. `const h = hospital({parent: w})` with bed and `h.beep(t, 90)`. Give a room that is not the first place its own world: `room({..., parent: w})`. Outside: `place('street')`, also `beach field forest mountain desert snow city garden cave sky`. Walls that fit the clothes: teal `#2b8d97` for man, warm yellow `#d9a24a` for guy and nurse, blue `#4a7fb5` for woman.

**Real furniture:** `model('sofa_02', x, y, z, parent, {turn: 90, size: 1})` stands on y. With `hang: true` y is its top. Only these names (width x depth x height in metres):

| Kind | Names |
| --- | --- |
| sofas and chairs | sofa\_02 1.8x0.8x0.7, sofa\_03 2.7x0.9x1.1, Sofa\_01 1.6x0.7x0.8, modern\_arm\_chair\_01 0.8x1.0x1.0, ArmChair\_01 0.8x0.8x1.1, mid\_century\_lounge\_chair 1.0x1.2x1.2, Rockingchair\_01 0.7x0.8x1.0, Ottoman\_01 0.9x0.6x0.6, dining\_chair\_02 0.4x0.6x1.0, painted\_wooden\_chair\_01 0.4x0.5x1.0, painted\_wooden\_bench 1.2x0.5x0.9, throw\_pillows\_01 1.0x0.6x0.5 |
| beds | GothicBed\_01 1.5x2.0x1.5, vintage\_day\_bed 2.0x0.8x1.1, old\_bed\_frame 0.9x2.0x1.2 |
| tables | dining\_table 2.3x1.4x0.9, round\_wooden\_table\_01 1.4x1.4x1.0, round\_wooden\_table\_02 0.8x0.8x0.8, wooden\_table\_02 1.1x0.7x0.8, modern\_coffee\_table\_01 1.2x0.6x0.4, side\_table\_01 0.6x0.5x0.6, painted\_wooden\_nightstand 0.5x0.5x0.6, ClassicNightstand\_01 0.6x0.4x0.7, metal\_office\_desk 2.0x0.9x0.8, wooden\_picnic\_table 2.2x3.0x0.8 |
| shelves and cupboards | wooden\_bookshelf\_worn 1.4x0.6x2.1, wooden\_display\_shelves\_01 1.1x0.4x1.6, steel\_frame\_shelves\_01 1.1x0.5x2.1, steel\_frame\_shelves\_03 2.4x0.7x2.3, vintage\_cabinet\_01 2.0x0.7x2.2, drawer\_cabinet 1.1x0.5x1.9, modern\_wooden\_cabinet 2.4x0.5x0.7, painted\_wooden\_cabinet 1.2x0.6x1.2 |
| kitchen | electric\_stove 0.5x0.7x0.9, vintage\_microwave 1.1x0.8x0.5, brass\_pot\_01 0.3x0.3x0.3, vintage\_electric\_kettle 0.3x0.3x0.3, food\_apple\_01 0.1x0.1x0.1 |
| lamps (l = hang: true) | hanging\_industrial\_lamp(l) 0.6x0.6x1.4, modern\_ceiling\_lamp\_01(l) 0.4x0.4x0.9, Chandelier\_02(l) 0.7x0.6x0.8, ceiling\_fan(l) 1.5x1.5x0.5, Lantern\_01 0.1x0.1x0.3, vintage\_oil\_lamp 0.2x0.2x0.8, desk\_lamp\_arm\_01 0.6x0.4x0.9, street\_lamp\_01 0.7x0.4x3.9 |
| on a wall | hanging\_picture\_frame\_01 0.6x0.0x0.8, hanging\_picture\_frame\_02 0.8x0.0x0.5, fancy\_picture\_frame\_02 0.7x0.1x0.8, ornate\_mirror\_01 0.5x0.0x0.7, wall\_clock 0.3x0.1x0.3, dartboard 0.5x0.0x0.5, industrial\_wall\_lamp 0.3x0.1x0.4 |
| living things | potted\_plant\_01 0.6x0.6x1.4, potted\_plant\_02 0.7x0.7x0.8, potted\_plant\_04 0.2x0.2x0.3, planter\_box\_02 1.3x0.5x0.5, planter\_box\_03 0.9x0.7x0.9, shrub\_02 5.3x2.1x2.1, fern\_02 2.0x1.7x0.4, tree\_stump\_01 1.4x1.6x0.6 |
| fun and luxury | Television\_01 0.6x0.5x0.5, boombox 0.7x0.2x0.5, vintage\_grandfather\_clock\_01 1.0x0.8x2.2, treasure\_chest 1.0x0.5x0.6, book\_encyclopedia\_set\_01 0.6x0.2x0.2, rubber\_duck\_toy 0.2x0.3x0.3, garden\_gnome 0.3x0.2x0.6 |
| boxes and barrels | Barrel\_01 0.6x0.6x0.9, wine\_barrel\_01 0.7x0.8x0.9, wooden\_crate\_01 0.8x0.4x0.3, wooden\_crate\_02 1.2x0.5x0.5, cardboard\_box\_01 0.4x0.5x0.3, wooden\_bucket\_01 0.4x0.3x0.6, metal\_jerrycan 0.3x0.2x0.5, cement\_bag 0.5x0.7x0.2, compost\_bags 1.9x0.9x0.8 |
| machines | portable\_generator 0.8x0.6x0.6, propane\_tank 0.3x0.3x0.6, utility\_box\_01 0.5x0.4x1.1, exterior\_aircon\_unit 1.8x0.4x0.9, korean\_fire\_extinguisher\_01 0.3x0.4x0.7 |
| tools | rusted\_spade\_01 0.2x0.1x1.1, picke\_dirty\_01 0.6x0.1x1.1, sledgehammer\_01 0.2x0.1x1.0, wooden\_axe\_03 0.1x0.2x0.6, metal\_tool\_chest 0.7x0.4x0.7, metal\_toolbox 0.4x0.3x0.3, tool\_cart 1.3x0.8x1.0, hand\_truck 0.6x0.7x1.4, watering\_can\_metal\_01 0.2x0.5x0.2, wooden\_ladder 1.0x0.5x1.3 |
| doors and stones | large\_castle\_door 2.0x0.3x3.0, boulder\_01 1.3x1.8x1.0 |
| food | hamburger\_buns 0.4x0.11x0.06, croissant 0.2x0.08x0.06, strawberry\_chocolate\_cake 0.24x0.24x0.08, carrot\_cake 0.23x0.23x0.1, lemon 0.07x0.07x0.1, yellow\_onion 0.07x0.07x0.09 |
| hospital and bathroom | wheelchair\_01 0.82x1.09x1.1, vintage\_crutches\_01 0.4x0.22x1.61, medical\_box 0.53x0.35x0.1, medical\_tape 0.05x0.05x0.03, vintage\_microscope 0.11x0.18x0.4, plunger 0.17x0.17x0.42, bleach\_bottle 0.09x0.06x0.29, multi\_cleaner\_bottle 0.09x0.09x0.23, drain\_cleaner 0.17x0.06x0.18 |
| sport and play | baseball\_01 0.07x0.08x0.08, baseball\_bat 0.06x0.06x0.91, american\_football 0.45x0.26x0.26, dirty\_football 0.22x0.22x0.22, lifebuoy 0.78x0.16x0.84, life\_jacket 0.7x0.18x0.99 |
| street and outside | fire\_hydrant 0.87x0.32x0.8, water\_manhole\_cover 0.69x0.69x0.07, metal\_trash\_can 1.85x0.56x0.91, plastic\_monobloc\_chair\_01 0.64x0.63x0.88, WetFloorSign\_01 0.3x0.36x0.63, security\_camera\_01 0.17x0.55x0.29, trashbag 0.53x0.46x0.57, wooden\_ladder\_02 0.99x0.62x1.72, concrete\_road\_barrier 1.55x0.64x0.84, old\_tyre 0.6x0.16x0.6 |
| school and office | SchoolDesk\_01 0.71x0.55x0.88, SchoolChair\_01 0.57x0.68x1.01, classic\_laptop 0.65x0.49x0.54, CashRegister\_01 0.6x0.62x0.62, round\_spectacles 0.16x0.15x0.05, magnifying\_glass\_01 0.13x0.03x0.27 |
| tools and danger | mousetrap 0.05x0.1x0.02, pliers 0.06x0.02x0.18, handsaw\_wood 0.04x0.63x0.17, crowbar\_01 0.04x0.13x0.56, measuring\_tape\_01 0.04x0.17x0.07, propane\_torch 0.07x0.06x0.33, Drill\_01 0.18x0.05x0.19, screwdriver 0.03x0.03x0.21, binoculars 0.17x0.29x0.08, Megaphone\_01 0.37x0.23x0.3, metal\_detector 0.29x1.19x1.12, rubber\_boots 0.89x0.27x0.37 |
| kitchen | wooden\_spoon 0.09x0.28x0.03, wooden\_cutting\_board 0.45x0.25x0.04, jug\_01 0.28x0.17x0.21, plastic\_bottle\_gallon 0.17x0.13x0.27, pot\_enamel\_01 0.26x0.18x0.18, plastic\_thermos 0.14x0.11x0.32, fishermans\_hat 0.32x0.35x0.12 |

**Own objects:** `box(w, h, d, material, x, y, z, parent)`, `cyl(radius, height, material, x, y, z, parent, axis, topRadius)`, `ball(radius, ...)`, `ring`, `turned([[radius, height], ...], material, x, y, z, parent, {wall, cut})` for round and hollow things, `sheet([[x, y], ...], depth, material, ...)` for flat outlines, `pipe([[x, y, z], ...], radius, material, parent)`, `gear`, `spring`, `flow`, `steam`, `flame`, `sparks`. Materials `M.name()`: `steel chrome alu iron brass copper gold rust wood planks concrete plaster brick tiles marble rock sand snow grass asphalt paint(colour) plastic(colour) rubber glass fabric water(colour, opacity) light(colour, strength)`, `WET(colour)` for everything soft inside a body, and `GLOW(colour)` for shining balls and bubbles (`M.light` makes flat discs: only for lamps and screens). Build things from 6 or more parts, with round edges, in real size.

**Camera:** one `cam(t, [...])` at the end of `update`. Keys: `{at, x, y, z, dist, yaw, pitch, dur, in}`.

- (x, y, z) = what is in the middle. The picture shows `dist * .5` metres in height and `dist * .28` in width: face `dist: 1.2`, head and chest 1.8, person to the knees 3, whole person 4.4, ear or eye .5.
- On a person: `{at, ...man.spot('mouth'), dist: 1.2}`. The captions are at three quarters of the height: keep the important thing in the upper two thirds.
- **Size check for every thing you build yourself: its width must be smaller than&#32;`dist * .2`&#32;and its height smaller than&#32;`dist * .3`.** An object .4 wide needs `dist` 2 or more. A person lying in bed: `dist` 2.6 or more to see head and chest.
- Fly through a tunnel: `{at, in: w, ride: [canal, .05, .5], dur: 3}`. Fly backwards out: `ride: [canal, .5, .2, 'back']`. A thing in front of the camera is .1 to .25 further along the tunnel.
- `yaw` -30 to 30 (never behind the back wall), `pitch` 0 to 35.
- **Dive:** the last key before a new world goes close to the hole: `{at: x - .9, ...man.spot('earR'), dist: .5, dur: .8}`, then `{at: x, in: w, ...}`. Coming back is a key without `in`. After every change of place, add a second key .1 later with a slow move (`dur: 2` or more), so the camera never stands still.

**Sounds:** `[second, kind, strength 0..1]`: `whoosh dive boom thud click snap pop squish buzz drip heart beep ding wind screech`. `dive` .5 before each new world. 12 to 20 in the whole video.

### 3B. Rules that keep it working

- `update` depends on `t` only: no `Math.random`, no counters, no clocks. Take every time from `s`, `e` and `said`.
- `said(line, word)` needs a word that is really in that line of `LINES`, without the comma. Call it only inside `update` and `SOUNDS`, never outside.
- `LINES` holds exactly the spoken words, one entry for each line, no title. Nearly all captions stay white: use `*stars*` around one word at most in the whole video.
- Order in `update`: `act` first, then `xray` or `cut`, then `glow`, then things that use `spot`, `cam` last.
- In every second something moves: the person, the hidden thing or the camera. Danger is big: `shake = .5`, set it back to 0 after it.
- Never put a ring or a wave around a body part: it cuts through the chin and the clothes. A pop, a pain or a shock is shown with the face, the hands and a sound. Rings and waves belong inside the body worlds only. Other effects (sparks, drops) next to a person are at most as big as a hand.
- The last picture is one simple object that everybody knows at once, made of round, soft or real furniture parts, or the person with a new face.
- Hands reach, eyes look: when something happens to a body part, a hand goes there and the mood changes in the same moment.
- Nobody stands in furniture, walls or another person (60 cm apart). Two pieces of furniture never share a place: compare x, z and the sizes in the table above.
- **Mistakes that were made before. Do not repeat them:**

| Mistake | Do this |
| --- | --- |
| a thing beside the hand, or two copies that swap | one thing with one `life` |
| a thing in the nose, eye or hair instead of the mouth or ear | `wear`, `swallow`, `spot`, never own numbers |
| an arm in front of the mouth | drink and eat with the hand that is farther from the camera |
| water that starts at the nose or ends in the air | `stream` with `spot('mouth')` and a real sink or glass |
| water that rises from below | it falls from above and stops on the thing |
| a claw through the thing | first `n.put`, then `n.scope`, same place |
| a thing drawn on top of the ribs as if it were outside | `shine`, then `fade` the ribs and go round with the camera |
| a jar inside a pillow, a lamp above a table | own table with free space, then `land` |
| a hand that swings across the face at the start | give `L` or `R` a near point in the first key |

- Two surfaces never lie in the same place: keep .01 apart.
- A thing in `skin` gets its place only with `sk.put`, a thing on a `limb` only with `.on`.
- No blood spray and no gore: a clean dark line (`cut`), a red swelling and shining dots are enough.

### 3C. Check — gates, in this order, none skipped

Do not deliver before the pictures are right (Beckett gates, run with this engine's tools):

1. **Storyboard stills:** one still per shot, look at every image. Subject in frame and sharp, nothing cut off, nothing floating or inside something else, hands look like hands, caption readable, full environment that suits the scene (blue only in inside-body macro shots), InnerExplain shirt + corner watermark visible and straight.
2. **Contact sheet:** frames across the whole film read as one continuous film; walks do not skate, arms swing, nobody jumps between frames, camera never inside a head or wall.
3. **Contact gate:** `ENGINE.check()` list empty — fingers touch, never inside the object, never floating off it (the pencheck rule).
4. **Final gate:** frame count and length match the voice, 30 fps, 9:16, sound present, loudness about -14 LUFS, no flash frames, no shader errors, brightness jumps only at deliberate cuts.
Fix the cause and run the failed gate again; never hide the thing or move the camera away to pass.

### 3C detail

The people and organs are missing until the user adds the people file: that is normal, never replace them with your own shapes. If you can run a browser, wait for `window.ENGINE` and save `ENGINE.storyboard().toDataURL('image/jpeg')` as a picture. Look at it and fix what is wrong. If you cannot, run `node --check` on `shot.js`, read your code against this list, and say that you did not see it running.

- [ ] every helper, name, mood, organ and model is written exactly as above
- [ ] every `said` word is in that line
- [ ] every world has a camera key with `in`, and everything in it has the world as parent
- [ ] every line shows what the voice says, on the word. Go through the nouns one by one (tube, needle, balloon, doctor): each one is really in the picture when it is spoken
- [ ] the camera key at every moment looks at the thing that happens, close enough
- [ ] every thing: you can name its start, its contact and its end, and `life`, `wear`, `hold`, `land` or `n.put` places it
- [ ] with a browser: run `ENGINE.check()`. It plays the whole video and returns a list of sentences about things that float, jump, vanish, cut through each other, or hands that cannot reach. Fix every sentence and run it again until the list is empty. An empty list is not the end: still look at the pictures

### 3D. Deliver

Give the HTML file and these steps:

1. Click **Export**, then **Download code**, and open the file in Chrome on a computer.
2. **Add people file**: choose `3d-people-organs.json` that came with this skill. Your browser remembers it, so you do this only once.
3. **Add voiceover**: choose your audio.
4. **Storyboard** (about a minute): the page also checks every object by itself. If it lists mistakes, click **Copy for Gemini** and paste them here. Then look at every shot yourself. Something wrong? Tell me the shot number and what to change.
5. **Play preview**, then **Download video**. You get an MP4. Keep the tab open until it finishes.

Never deliver WebM, and never rename another format to .mp4. Never post or upload it anywhere yourself. Then give the ready-to-copy publishing pack, punchy American English:

- **3 viral title options** (under 60 characters each, curiosity gap, no "shocking", never another creator's name)
- **Description** (2-3 lines with the source + 5-8 hashtags)
- **Tags** (12-15 comma-separated SEO tags)
- **Thumbnail / cover prompt** (one concise 9:16 image prompt: the sharpest 3D close-up hook frame in its real place (home/street/market as suits the story), no cluttered text)
- One funny question for the pinned comment.
- **The description must always end with this line:** `Organs: BodyParts3D, © The Database Center for Life Science, CC BY 4.0`
Mention any visible flaw honestly in one line and offer the fix. If the voice is not in yet, say clearly "voiceover not in yet"; when it arrives, re-time and re-join only — do not rebuild the scene.

---

## STAGE 4: Changes

"Shot 4" is line 4 (`LINES[3]`, `s[3]`). Change only the lines of `shot.js` for that shot, join the files again and give the complete HTML.

| The user says | Do this |
| --- | --- |
| the page is empty or stuck on Loading | find the error in `shot.js`, fix, join again. The page needs the internet |
| "The page has a mistake: ..." or "Send this line to Gemini" | that is the exact error of the page: find it in `shot.js`, fix it, join again and give the complete HTML |
| "The checker of the page found these mistakes..." | fix every line of the list. The second in the line tells you which key it is. Do not hide the thing or move the camera away: place it right |
| the people are missing | the name must be one of the ten names in 3A. The user must click **Add people file**. In the preview inside Gemini there are no people: that is normal |
| the picture is only one colour | the camera is inside a wall or looks past the thing: use `.mid` and `ride`, or a smaller `yaw` |
| too far away, boring | one thing fills the picture: smaller `dist`, a hero close-up (`skin`, `limb`, `finger`, `neck`), dots and arrows, more moods, one more dive |
| a hand is wrong | the point is too far from the shoulder: put the person closer |
| the voice and picture do not fit | `LINES` must have exactly the spoken words |

## Credits

Methods combined from One-Take Shorts by Pocket Theory (master workflow + engine), Beckett AI / AI With Shane zack-d-style-skill, and zack-history-short. People: Microsoft Rocketbox (MIT). Organs: BodyParts3D, © The Database Center for Life Science, CC BY 4.0. Furniture/materials/places: Poly Haven (CC0). Full credits and licences: `LICENSES-CREDITS.md`. Nothing here claims another creator's work, footage, scripts or logos as Harman's; "in the style of" is a general visual genre only.