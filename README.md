# RTV Website 2.0 prototype

A design prototype, not the official RTV website. Some content is sample text.

Plain HTML, CSS and JavaScript. No build step and no libraries: open `index.html` in a browser.

| Page | File | Figma page |
|---|---|---|
| Homepage | `index.html` | RTV Naslovna |
| Article | `vest.html` | RTV jedna vest |
| First TV programme | `prvi-program.html` | RTV Prvi program |
| TV 1 schedule | `satnica.html` | RTV Satnica |
| Weather | `vreme.html` | RTV Vreme |

- `css/style.css`: design tokens at the top (light and dark), then components.
- `js/shared.js`: everything that repeats (header, menus, sidebar widgets, footer). Change it once and all pages follow.
- `js/main.js`: interactions.
- Motion: durations and easing are tokens in `css/style.css`; animation rules are in its "Motion" section. All of it is off when the reader asks for reduced motion.
- `js/icons.js`: Phosphor icons used on the pages.
- `js/icon-motion.js`: icon animation on mouse hover and keyboard focus. `ikone.html` shows every icon on one screen.
- `assets/`: logos and programme graphics exported from Figma, picture placeholders, and the Roboto font.

## What works

Light and dark theme, mega menu, mobile menu, weather city picker, Cyrillic to Latin switch, tabs, photo gallery, share menu with copy link, the comment form with its error messages, print, hiding the social bar, and a back-to-top button that shows once the footer is on screen.

## What is simulated or missing

- All photos are placeholders.
- The audio player counts time but plays no sound.
- "Најчитаније" uses the same five stories in a sample order, because the design only shows "Најновије".
- The schedule has content only for ТВ 1, and the schedule page only for Thursday.
- Weather figures are a snapshot from the design (27.12.2026).
- Search, live stream, sending comments, sharing to networks and the other languages show a short message.
- Links to pages that are not in the prototype show the same kind of message.
- On phones, long lists show the first four items, as in the Figma phone layouts.
- Layouts between phone and 1512 px are not in Figma. They were worked out here.

## Before going live

- Keep the credit for the Orthodox Cross icon (CC BY-SA 3.0). It is in the footer.
- Put real pictures with cleared rights in place of `placeholder*.svg`, and remove the `noindex` tag and the prototype label from the pages.
