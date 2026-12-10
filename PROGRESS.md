## V2.1 (10 Dec 2026): stickman restyle
Hamza found the cut-paper look childish. Whole game redrawn as stickmen: ink-line fighters with animal heads, sketchbook backgrounds, ink-and-paper UI. Anti-world keeps a neon glow. Gameplay unchanged from V2.0.

## V2.0 (10 Dec 2026): fresh start from the story
Hamza asked to strip everything and rebuild around his story. New look: cut-paper world for the normal side, glowing neon for the Anti-world. Characters get a white sticker outline, Anti things glow.
- Playable now: Mouse (nerfed), Dog, Hen. Fox unlocks after the Level 1 boss.
- Abilities with a charge bar: Mouse tail whip, Dog throw away, Hen egg blast, Fox bite. Ability power grows each use.
- Enemies: Anti-men (goo), Anti-girls (magma, kick), Anti-rocks (curl and roll), boss = Anti version of your animal (teleports, throws rocks, minions stay on the field).
- Weapons: rock, pan (also bats thrown things back), feather, slime ball, bazooka, pillow.
- Story: 5 levels in Chapter 1 (5 locations), 10 fights then the boss, clue piece per boss (10 total planned).
- Name your fighter. Progress saved in the browser.
- Not built yet: outfits, grooming, more animals, Chapter 2 (clues 6 to 10), PvP, music, 25 more locations.

# Progress log

## V1 (10 Dec 2026)
- Single-file game: `index.html`
- 10 animals with different speed, power, health, jump
- 5 arenas, Exoplanet has low gravity
- Best of 3 rounds, 60 s timer, CPU (Easy / Normal / Hard) or 2 players
- Springy ears, tails and cheeks, hit words, screen shake, slow-mo KO
- Sound effects only

## Next
- Play-test feel: speed, hit weight, boring animals
- Installable phone version (PWA)
- Music
- Android app via Capacitor, then Play Store (USD 25 fee, 12 testers for 14 days)

## Rules for new builds
- Bump the version number in the title, badge, file name and docs
- Copy each release into `versions/` and commit it

## 10 Dec 2026: vision captured
- Full wishlist saved in `DESIGN.md` (story mode, anti squad, weapons, abilities, outfits, grooming, 30 locations).
- GitHub Pages (live link) paused by Hamza, to do later.
- Plan: build in small slices, one version at a time.

## V1.3 "Chaos pass" (10 Dec 2026)
- Chunkier characters: bigger heads, thicker outlines
- Weapon drops (every ~7 s, walk over to grab, punch to use, 15 s timer): rock (thrown), pan (big CLANG hit), feather (tickle, enemy laughs and is helpless), slime ball (enemy stuck), bazooka (3 rockets, big explosion)
- Explosions, debris, smoke, shock rings, stronger screen shake on heavy hits
- Portrait HUD with weapon slot, brighter busy hangar level with windows, crates and a rocket
- Style reference: bright Flash-cartoon chaos (look and mood only, nothing copied)
- Next: per-animal moves, special abilities, Anti-girls/rocks, boss, more locations

## V1.2 (10 Dec 2026)
Visual redesign only, game logic unchanged.
- Smooth cartoon characters: outlined curved shapes, no visible pixels, ears and tails still bounce
- Canvas is now 3x sharper (1440x810), pixel scaling removed
- Smooth backgrounds, platforms, particles, health bars and text (new rounded font)
- Next: weapon drops, per-animal moves, abilities, Anti-girls, Anti-rocks, boss

## V1.1 (10 Dec 2026)
- New side-view scrolling map (Hangar Deck, 1400 px wide) with platforms and pits
- Jump, drop-through, grab, throw, slam. Falling in a pit kills Anti-men and costs the mouse 25% XP
- Only the Mouse is unlocked (nerfed). Other animals show as locked. You can name your fighter
- Enemy: fast goo Anti-man. Fights 1 to 10 scale up (more enemies, tougher goo). Progress saved in the browser
- Chapter 1, Level 1 only. No boss, weapons, abilities, outfits or grooming yet
- The V1 two-player mode is parked until later
- Next: weapons drops, special abilities, Anti-girls and Anti-rocks, boss
