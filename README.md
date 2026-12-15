# BG27 Lucky Seven

A push-your-luck card game: you against three computer players (Nova, Pip and Juno). First to 200 points wins.

Play it by opening `index.html` in a browser. It's a single page with its own fonts and icons, and works offline after the first visit (`sw.js`).

## Rules in brief
- **Draw card** to take another card, or **Bank** to keep this round's points and sit out the rest of the round.
- Draw a number you already have and you **bust**: 0 points for the round.
- Seven different numbers is a **Lucky Seven**: +15 and the round ends for everyone.
- The pile carries on between rounds. Played cards go to a used pile and only come back, shuffled, once every card in the draw pile has been drawn.

## The deck (102 cards)
| Cards | Count | Effect |
|---|---|---|
| Numbers 0–12 | 79 | As many of each as its value (one 0) |
| +2, +4, +6, +8, +10 | 1 each | Bonus points |
| ×2 | 1 | Doubles your number cards |
| −2, −4, −6, −8 | 1 each | You choose which player still in loses the points |
| ÷2 | 1 | You choose which player still in has their number cards halved |
| Freeze | 3 | A player banks now and is out for the round |
| Draw Three | 3 | A player must draw three cards |
| Lifeline | 3 | Cancels one duplicate |
| Steal | 1 | Take one card from another player |
| Swap | 1 | Swap one of your cards for another player's |
| Discard | 1 | Another player loses all their cards and starts again from 0 |

Penalty and action cards only affect players still in the round: anyone who has banked (or been frozen) is safe.

Scoring: number cards (×2, ÷2) + bonus − penalty + 15 for a Lucky Seven, never below 0.
The in-game Rules and Card guide (icons at the top of the menu) have screenshots, in `shots/`.

## Make it live with GitHub Pages
Settings → Pages → Deploy from a branch → `main` / `/ (root)`. The game is then at
`https://brijeshgor-cpu.github.io/bg27-lucky-seven/` (Pages on a private repo needs a paid plan; otherwise make the repo public).

## Add to your phone's home screen
- **iPhone (Safari):** open the game, tap Share, then **Add to Home Screen**.
- **Android (Chrome):** open the game, tap ⋮, then **Add to Home screen** (or **Install app**).
It opens full screen with the Lucky Seven icon and works offline once it has been opened online.

## Updating
The phone serves its saved copy first and downloads any new version in the background, so a change shows on the next launch. Bump `CACHE` in `sw.js` when you add or rename files.
