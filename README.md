# Skill — All-Rounder Agent Skills Repo

Harman da apna skill repo. Har category da code/rule ik jagah, taaki agent nu har vaar sikhana na pave.

## Categories
- animation/ — movement, walk, emotion, styles (Roblox, anime, Pixar, clay, 2D, horror, funny, emotional, action)
- character/ — identity, haircut, clothes, faces, consistency
- environment/ — town, house, shop, cars, people, rain, lightning, full scenes
- voice-music/ — narrator/character voices, emotion, whisper, music, sound
- captions-poster/ — captions inside screen, poster cover, tags, comment question
- story-script/ — hook, parts, cliffhanger, one secret one question, collage reference
- video-production/ — storyboard, demo first, render, highest quality, check frames
- web-ui/ — web apps, UI, generative widgets
- tools-setup/ — Antigravity, skills install, env setup, token saving

## Rules
- Demo/storyboard first, then full render
- No empty scenes, background alive
- Reuse code/characters/places, save new builds
- Check frames/voices before delivery

## External skill repos (reference)
- https://github.com/CloudAI-X/threejs-skills — Three.js skills
- https://github.com/bradautomates/claude-video — Claude video
- https://github.com/JuneYaooo/rea-video — rea-video
- https://github.com/AustinZ21/cinematic-skills — cinematic skills
- https://github.com/anthropics/skills/tree/main/skills/webapp-testing — webapp testing
- https://github.com/CocajolaOffical/town-story-engine — town story engine
- https://github.com/laSenu/roblox-in-this-town — Roblox in this town
- https://github.com/playlikemen/roblox-reels-skill — Roblox reels skill

Markdown from the above repos is copied category-wise in this repo with attribution; see ATTRIBUTION.md for licenses (MIT / Apache-2.0). No code, scripts, hooks, or binaries copied.

## Code snippets (original, ready to use)
animation/walk.js emotion.js camera.js | character/leo.js dealer.js mom.js crowd.js
environment/town.js scrap-shop.js house.js rain-lightning.js day-night.js
voice-music/tts.py music.py sfx.py | captions-poster/captions.py poster.py hashtags.py
story-script/script-template.md collage-prompt.md
video-production/render.py storyboard.py check-frames.py assemble.py
web-ui/widget.html landing.html | tools-setup/setup.md

## Reference style: phone-trap (Derpy)
Studied 2026-12-27 from @derpyanimateseverything "I'm Trapped Inside Your Phone"
https://www.instagram.com/reel/DhabYRUPb1x/ — method/style/quality only,
original code and rules, no copied script/dialogue/assets.
- story-script/derpy-phone-style.md — hook, loop, anchor, escalation, callback
- animation/derpy-phone-effects.js — giant thumb, erase wipe, sky crack,
  stacking tower, human ladder, barrier bird
- environment/derpy-town.js — bright school street, wet road, full scene
- character/red-hoodie-boy.js — hero back-view pointing at sky
- captions-poster/one-word-captions.py — one word centre, pop-in
- voice-music/derpy-narration.md — single narrator pace/emotion/SFX
- video-production/derpy-quality-check.md — quality bar + reject list

## Quality: match sample still (2026-12-27)
Sample still quality is the bar — detailed faces, cloth texture, soft light,
saturated colours, depth, full background. Flat/simple frame = reject.
- animation/camera-angles.js — wide/medium/close-up/low/high/over-shoulder,
  push-in, zoom-out reveal, dolly, pan-follow-flying, no jump cuts, faces not cut
- animation/flying.js — natural flight, wind swirls, tilt, spacing, takeoff/landing
- character/detail.js — hair, hoodie strings/pocket, jeans folds, shoes, backpack
- environment/detail.js — market crates/lanterns/bunting/cobblestone, house, school
- video-production/quality.md + frame-check.py — still-vs-sample check, reject list
