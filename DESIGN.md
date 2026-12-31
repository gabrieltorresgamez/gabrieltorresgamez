---
name: TORRES OS
description: A personal portfolio presented as a small workstation desktop in the browser, in TORRES. Lab Instrument.
---

# Design System: TORRES OS

## Overview

The site is a small operating system, not a page. Content sits in windows on a desktop with a faint 32px grid; each window is a file with its name in the title bar. On small or touch screens, and without JavaScript, the same windows stack into one column.

The design system is **TORRES. Lab Instrument** (https://github.com/gabrieltorresgamez/TORRES./tree/main/systems/lab-instrument). Colour, type, radius and elevation values live there and are vendored unchanged in `src/css/foundation.css` and `src/css/tokens.css` (only the font URLs differ). Do not copy values into this file. It records how the site applies them.

## Themes

Four themes: `light`, `dark`, `hc-light`, `hc-dark`. `src/js/mode.js` sets `data-theme` on `<html>` from `prefers-color-scheme` and `prefers-contrast: more`, and follows changes live. There is no theme switcher. Without JavaScript the page is `light`.

The terminal and boot screen are dark in every theme: `mode.js` sets `dark` or `hc-dark` on their contents, on `--terminal-ground`. The window edge and shadow follow the page.

## Colour, type and shape

- One accent, Signal Viridian: name, primary button, front window's icon label, focus ring, caret, terminal prompt, wordmark dot.
- Terminal amber is key terms and commands, green is "now", blue is organisations and URLs. Nowhere else.
- B612 for headings and reading; B612 Mono for the wordmark, filenames, icon labels, terminal, boot log and code. Self-hosted in `src/assets/fonts/` with `B612-OFL.txt`. Only weights 400 and 700 exist.
- Hero size is `clamp(2.75rem, min(5.8vw, 9vh), 5.5rem)`.
- 4px corners, 3px on small controls. No pills, gradients, glows or status badges.

## Layout

There are two layouts. A script that runs before first paint picks one.

**Desktop** applies when the viewport is at least 900px wide and 560px tall and the pointer is fine (a mouse or trackpad). The page does not scroll. A fixed 2.5rem menu bar sits on top and the rest is the desk:
- File icons sit top left in a grid of two 8.25rem columns.
- The name sits bottom left, 2rem from the edges.
- The Privacy link sits bottom right, 1rem from the edge.
- Windows are absolutely placed, at most the desk height minus 2rem, and scroll inside.
- `about.md` opens top right (30rem wide, 2rem from the top and right edges). The other files open on the right as a cascade, each 1.5rem lower and further left than the last, 32rem to 40rem wide.
- From 90rem wide, the terminal opens at start in its own column at the bottom (21rem tall), between the name and `about.md`, so the two never overlap. Below 90rem only `about.md` opens at start and the terminal opens on request over the lower left (`min(32rem, 100% - 4rem)` wide).
- Windows drag by the title bar. A window cannot go above the menu bar, and at least 96px of it stays on screen at each side.
- A maximised window fills the desk with a 0.75rem margin (2rem at the bottom, so the Privacy link stays visible). Its text column stays at most 40rem wide; the terminal uses the full width.

**Stacked** applies everywhere else, including without JavaScript. It is one column, at most 44rem wide, with a sticky menu bar, the name first, then the icons as a wrapping grid (7rem minimum per icon), then every window in order with a 1.25rem gap, then the Privacy link, centred. Icons are plain anchor links. Window buttons are hidden. Without JavaScript the terminal and its icon are hidden. If the window script fails to load, the desktop falls back to this layout.

**The privacy page** always uses the stacked layout and loads no script. It is the menu bar (the brand links home, there is no clock) and one window, `privacy.md`, with no buttons.

When the viewport changes from one layout to the other, dragged windows return to their start positions. Below 30rem the clock is hidden and the menu bar gaps drop to 0.75rem.

Spacing comes from the foundation scale (0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3 and 4rem): 1.25rem for most gaps, 1.5rem for window padding, 1rem for terminal padding, and a page gutter of `clamp(1.25rem, 5vw, 2rem)`.

## Components

- **Window** (`.win.lab-window`): chrome comes from the system. `.is-front` (set by `os.js`) switches border, shadow, title ink and the hatched bar together, and the file icon turns accent. The stacked page has no shadows. No cards inside windows; entries are separated by a hairline.
- **Wordmark:** `[TORRES_OS.]`, B612 Mono 700, accent dot.
- **Icons and favicon:** inline copies of the system's `currentColor` document, folder and terminal drawings; `torres-mark.svg` as favicon.
- **Primary button:** one per page. Accent fill, 1px ink outline, inverts to ink on hover.
- **Desktop grid:** `.lab-desktop` on `<body>`. Window interiors stay flat.
- **Menu bar:** 2.5rem, `--surface-raised`, hairline below.

### Motion
- **Boot:** an always-dark full-screen log that plays once per browser session, on first load only. Three log lines print at 400, 750 and 1200ms, and each `[ ok ]` arrives 200, 250 and 800ms after its line, so the rhythm is uneven on purpose. The welcome line prints at 2300ms. A block cursor blinks in steps on the line being worked on. The screen fades out in four steps over 240ms from 3000ms, and the windows start opening as the fade starts. Any click or key skips it. It runs in CSS, so it ends even if the script fails.
- **Pointer only:** windows animate when opened or closed with the mouse. Anything started from the keyboard (Enter on an icon, Escape, the terminal's `open` and `exit`) happens at once, with no transition.
- **Open:** a window fades in and scales from 0.96 to 1 in 180ms with the ease-out curve `cubic-bezier(0.23, 1, 0.32, 1)`. A window opened from an icon grows from that icon.
- **Close:** a window fades out and scales to 0.97 in 120ms.
- **Maximise and restore:** instant.
- **Start:** on wide desktops the terminal opens first and `about.md` follows 70ms later.
- **Press and hover:** press scale takes 140ms with the same curve. The button colour change takes 160ms.
- **Reduced motion:** no boot sequence, no scaling, no press transitions, no smooth scrolling. Windows still fade.
- Hover styles apply only on devices that hover with a fine pointer.

## Do's and Don'ts

- **Do** take values from the system's tokens; fix a token upstream, then re-vendor.
- **Do** give new content its own window, filename, icon and terminal entry, read from the same HTML.
- **Do** check all four themes, the stacked page and the page without JavaScript.
- **Do** keep hover styles inside `(hover: hover) and (pointer: fine)`.
- **Don't** add a second accent, orange or coffee colours, or decorative telemetry.
- **Don't** animate elevation, or add motion beyond the list above.
