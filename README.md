# Duo Sharing — The Next Level

A self-contained static 16:9 presentation based on the supplied Cinematic Deck and revised 73-slide PowerPoint. The running deck has 82 pages (73 source pages, 1 world map, 6 chapter covers, 1 thank-you page and 1 Q&A page). There is no build step or runtime CDN dependency.

## Run / GitHub Pages

1. Unzip the archive. Put its **contents** (not the ZIP itself) into the root of your GitHub repository. Keep `index.html`, `css/`, `js/`, `img/`, `vid/`, `th/`, `fonts/` and `.nojekyll` in the same relative locations.
2. In repository Settings → Pages, choose Deploy from a branch, your selected branch (usually `main`), and `/ (root)`.
3. Open the Pages URL after deployment. You can also open `index.html` in a regular local browser or use a simple static server. A fullscreen-capable browser is recommended. Fullscreen behavior depends on the browser and its policies.

## Presenter controls

| Key / action | Result |
|---|---|
| Enter / Space / click Enter | Start the presentation |
| Right / Down / PageDown / Space / click blank slide | Next slide or reveal next item |
| Left / Up / PageUp / right click | Previous slide or reveal |
| J | Jump to the world map |
| G | Thumbnail overview |
| 1–82, then Enter | Jump to presentation slide number |
| Home / End | First / last slide |
| F | Toggle fullscreen |
| B | Blackout |
| K | Pause/resume video |
| M | Toggle video sound |
| R | Replay current video or slide animation |
| X | Toggle performance mode (quick transitions, fewer ambient effects) |
| Click year header | Focus / unfocus a year in either program map |
| Click photo or coursework artifact | Expand the original image; Escape closes it |
| Q&A speaker buttons | Highlight which speaker the question is for |

The opening is a live ~10-second CSS/Web Animations sequence, not a pre-rendered Remotion video. Click Skip Intro to jump to its final frame. Chapter environments and characters are procedurally drawn pixel art in `js/pixel-world.js`; timing and presentation behavior are editable in `js/next-level.js`. Existing original video clips remain in `vid/`, and the four newly restored clips from PowerPoint slide 15 are in `vid/new/`.

## Source / slide mapping

- `js/source-content.js`: structured text and selected media metadata extracted from the updated PowerPoint; not used as an external service.
- `index.html`: original deck engine and legacy native IT slide content.
- `css/next-level.css`: revised layout and cinematic/arcade styles.
- `js/next-level.js`: ordered presentation, chapter scenes, redesigned marketing and selected IT slides, interactive controls.
- `js/pixel-world.js`: original editable sprite and world animation source.
- `th/`: thumbnail assets for the overview. New thumbnails are browser captures where available; if unavailable, a labeled fallback is used.

The final Q&A is the seventh chapter; it follows Thank You immediately. Advice cover is before Time Management. Old IT cinematic layouts and media are retained where appropriate, with revised labels and interaction; Marketing pages and the two learning roadmaps use newly composed editable HTML layouts.

## Privacy and publishing

This source includes the photos, grades, coursework, screenshots and videos you provided. Review personal information and third-party permissions before deploying to a public repository or Pages site. A public GitHub Pages URL is not private simply because the URL is unlisted. No tracking or external analytics was added.
