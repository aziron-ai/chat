# 01 Reference notes

Studied live on 2026-12-21 in headless Chrome at 1440x900 and at 375x812 (phone user agent, touch, 2x).
Screenshots: `ref-shots/<site>-1440-0..5.jpg`, `ref-shots/<site>-375-0..7.jpg`, overview sheets `*-sheet.jpg`.
Helper: `tools/shot.mjs` (prints page height, type sizes, request hosts and transferred size).
These notes take quality and pacing only. No text, code, image or layout is copied.

## Measured

| | t3.codes | cursor.com | antigravity.google |
|---|---|---|---|
| Theme | dark only, black | light only, warm off-white | light, one dark band near the end |
| Page height at 1440 | 4272 px (under 5 screens) | 9047 px | 10621 px |
| Page height at 375 | 4859 px | 10786 px | 9045 px |
| Transferred, 1440 | 182 KB, 25 requests | 5650 KB, 186 requests | 11313 KB, 116 requests |
| Other hosts | 1 (GitHub API for the star count) | cookie consent, tag manager, ad pixel | fonts, analytics, ad hosts |
| Sideways scroll | none | none | none |
| Main headline 1440 | 76 px, weight 600, tracking -0.03em, line 1.05, centred | 26 px, weight 400, left | 80 px, weight 450, line 1.1, centred |
| Main headline 375 | 34.5 px | 24 px | 37.6 px |
| Section headline 1440 / 375 | 48 / 32 px | 22 to 36 / 21 to 34 px | 42 / 28 px |
| Lead text 1440 / 375 | 19 / 16 px, grey | 16 / 15 px | 16 px |

## t3.codes

- Hero: one sentence headline, two-line lead, ONE filled button ("Download for <detected system>"), a quiet
  text link under it. The top edge of the product window shows above the fold, so the page says "scroll" without
  an arrow.
- The product is an HTML/CSS drawing, not a bitmap: sidebar with sessions, conversation, composer. Sharp at any size.
- Pacing: 5 sections, each with one idea and a different layout: centred hero; a moving row of quotes; a left-aligned
  heading over a row of cells; text right / drawing left; terminal left / list right; centred closing with the same
  button. Thin horizontal rules separate sections. Lots of empty space above each heading (about 120 px).
- Phone: the button text changes to the phone's system; headings stay left where they were left. Weak point: the
  product window is scaled down whole and is unreadable at 375 (about 230 px wide).
- Weight: the only one of the three near our 500 KB limit. System font stack first, Inter as fallback.
- Not for us: quotes, star counts and user numbers (we have none and must not invent any); floating brand icons.

## cursor.com

- Light, calm, almost no colour: off-white page, near-black text, one orange for text links. Weight 400 everywhere;
  size and space do the work, not bold.
- Rhythm: text block (short heading, two lines, one link) beside a LARGE product surface, and the side changes from
  section to section. Product surfaces sit on a painted backdrop inside a soft grey frame.
- Product surfaces are live HTML. On the phone they are CROPPED (a part of the window at readable size), not scaled.
  This is the better answer to the t3 weak point.
- The closing is one very large line (72 px) and one button. The footer is a plain link grid.
- Weak points: 5.6 MB and 186 requests; a cookie banner that covers about a quarter of the phone screen on every
  screenshot; a hero that was only a logo and two lines at capture time, product below the fold.
- Not for us: customer logos, quotes from named people, "trusted by" lines, changelog and blog rows (no content).

## antigravity.google

- Hero: a very large centred headline (80 px) with two buttons, on a white page with small moving coloured marks.
  The product comes only after a full screen of scrolling.
- Best part: the product list. The text stays on the left (name, three lines) while large rounded visual panels pass
  on the right. One idea per screen, generous height.
- Download: the page names both Mac chips next to each other ("Apple Silicon" / "Intel") and lists the systems in one
  plain line. On the phone the download button becomes "send link to desktop", which admits that a phone cannot
  install a desktop app.
- Weak points: 11 MB, video, typed-text animation in headings (text is half-written in a still screenshot, so it also
  reads badly with reduced motion), many centred blocks in a row on the phone, ad and analytics hosts.
- Not for us: particles, typed headings, video, people photos, blog cards, the giant footer wordmark.

## What Aziron takes (quality and pacing only)

1. A short page: 6 to 7 sections, one idea each, under about 6 screens at 1440. t3 shows this is enough.
2. Product drawn in HTML/CSS, visible on the first screen at 1440 (top of the window above the fold).
3. One filled button per screen. Everything else is a text link.
4. Every section gets its own layout, and text sides alternate (cursor); a pinned text column beside passing panels
   (antigravity) is a good pattern for the main idea, but only where position:sticky does it without script.
5. Type scale in the measured range: headline about 64 to 72 px at 1440 and 34 to 36 px at 375, weight 600, tracking
   about -0.03em; section headings 40 to 44 px and 28 to 30 px; lead 18 to 19 px and 16 to 17 px.
6. Space: about 112 to 128 px between sections at 1440, 64 to 72 px at 375. Thin rules, not boxes, between sections.
7. On the phone the product drawing is re-flowed or cropped to one readable part (conversation and composer), never
   scaled down whole.
8. Downloads: suggest the detected system, show both Mac chips side by side, list every system in plain text.
   On a phone say plainly that Aziron is a desktop app and still show every link.
9. No banner of any kind: no cookies and no trackers means nothing has to cover the first screen.

## What Aziron does differently

- Light page with the product's own blue as the single accent; the references are black, warm grey and Google
  white. The window drawing is the light Aziron window from the real session.
- No social proof at all (none exists). The space goes to the product idea: separate copies, joined work,
  checks, Take back.
- A plain "what it does not do" block (needs a server account, model requests go through the server, installers
  not signed yet). None of the three references says such things; for Aziron it is part of the tone.
- Weight budget under 500 KB with self-hosted Inter (one variable file, Latin subset) and no images except the
  logo and the share image.
