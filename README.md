# Reaction Time Test

How fast are your reflexes? Wait for green, click as fast as you can, and get your average over 5 tries.

## How to play

- Click or tap the box (or press Space) to start a try.
- Wait for green, then click immediately.
- After 5 tries you get your average. Your best average is saved.

## Run it

Open `index.html` in any browser. There's nothing to install and no build step.

To play it online, turn on GitHub Pages for this repo (**Settings → Pages → Deploy from a branch → `main`**). It will be at `https://<your-username>.github.io/reaction-time/`.

## How it works

The wait before green is random (1.5 to 4 seconds) so you can't anticipate it. Times are measured with performance.now(), which is accurate to well under a millisecond, though your screen and mouse add some delay of their own.

## Files

- `index.html`: page layout
- `style.css`: shared colors and buttons
- `game.js`: all the game logic
