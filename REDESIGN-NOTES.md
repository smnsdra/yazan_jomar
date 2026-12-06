# Yazan Jomar Portfolio — Redesign Update

## What changed
- Added a unified musical-editorial visual layer in `css/identity.css`, loaded after each page's existing styles.
- Refined typography, spacing, atmospheric lighting, glass surfaces, navigation, footer, and responsive compositions.
- Re-art-directed the homepage hero while retaining the original photography, bilingual text, and supplied animated logo.
- Added original editable SVG artwork: oud-inspired string divider, rosette geometry, and waveform.
- Added an oud-inspired string illustration to the homepage hero.
- Reworked photo carousel presentation and controls styling while preserving the existing carousel, swipe, autoplay, and lightbox implementation.
- Gave the Television & Media video frame a restrained analogue broadcast treatment.
- Added `js/identity.js` for current-page navigation state, carousel keyboard support, and subtle desktop pointer response.
- Added a typewriter-style opening cue around the existing animated logo intro.
- Kept all original pages, content, media files, and existing JavaScript page features.

## New files
- `css/identity.css`
- `js/identity.js`
- `assets/musical-graphics/oud-string-divider.svg`
- `assets/musical-graphics/oud-rosette.svg`
- `assets/musical-graphics/waveform.svg`

## Validation performed
- Checked all seven HTML pages for local asset references.
- Checked all JavaScript files with Node's syntax checker.
- Parsed the new stylesheet for CSS syntax errors.
- Verified that the new stylesheet and interaction layer are included on all seven pages.
- Tested every page at desktop and mobile widths with Playwright; all checked views remained free of horizontal overflow.
- Verified mobile navigation opening, keyboard Escape behavior, and menu focus behavior.
- Verified the shared skip-link, lightbox, language switch, and carousel structures in the rendered pages.

## Notes
- The site remains a static HTML/CSS/JavaScript project; no framework or heavy dependency was introduced.
- Existing audio and video files and their playback implementations were preserved.
- The contact form has no remote form endpoint; it opens the visitor's mail application with the submitted details.
