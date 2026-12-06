# The Lantern Keeper

A complete, original point-and-click adventure game that plays offline in a
desktop browser from static files. No network requests, no libraries, no
build step — open `game/index.html` and play.

## The story

Wren is the new keeper of the great lamp above the bay, and the lamp has
been dark for three nights. Oil, a wick, and a flame — that is all it takes
to bring the light back. But the matches are gone, the wick drawer sticks,
and the only man who keeps a dry matchbox is Bram, the old fisherman on
the cliff path, who will not hand a flame to someone who has not proven
themselves a keeper first.

## How to play

- **Click a glowing spot** to walk Wren there; the action fires on arrival.
- **Click an object in the satchel**, then click where to use it.
- **Tab** cycles the hotspots, **Enter** uses the focused one, **1/2/3**
  switch between scenes you have already reached, **Esc** closes dialogue.
- The puzzle is a chain, and the story tells you the order: oil and wick
  from the cottage, matches earned from Bram, then the great lamp — oil,
  wick, flame. Every wrong combination answers with a hint, never silence.
- Bram remembers what you did: talk to him again and his lines change.

## The three scenes

1. **Wren's Cottage** — oil can, wick drawer, the little brass lantern.
2. **The Cliff Path** — Bram, the way lantern post, the grey gull, the
   stairs to the lamp room.
3. **The Lamp Room** — the great lamp itself, the old keeper's logbook,
   and the window over the sleeping bay.

Light the lamp to win. Sounds are synthesized with WebAudio; there are no
audio files.

## Layout

- `game/` — the playable game: `index.html`, `css/style.css`, and one
  JavaScript file per job under `game/js/` (`state`, `paint`,
  `characters`, `dialogue`, `inventory`, `puzzle`, `engine`, `main`).
  Every scene is painted fresh on canvas with gradients and shapes.
- `screenshots/` — four real renders of the game, taken in headless
  Chrome: the cottage, the cliff path with Bram, the lamp room ready for
  the match, and the lamp lit.
- `main.ts` — the make.fun entrypoint (Node 22): copies `game/` and
  `screenshots/` to the output directory and writes `dossier.json`.

## Running it

Serve `game/` with any static server and open `index.html`, for example:

```
cd game && python3 -m http.server 8321
```

Screenshot presets (states the game can reach by play) are available as
`?shot=1` … `?shot=4`.

## License

MIT — see `LICENSE`.
