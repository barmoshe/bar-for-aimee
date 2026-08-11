# Brand read: Aimee

Read on **2026-08-11**. This file is the record of where every value in
`src/marketing/aimee/aimee.css` came from, so a later change can be checked
against a source instead of a memory.

## Why the source is not their website

Aimee's officially listed website is **hireaimee.com** (confirmed on their
LinkedIn About tab). It is a **GoDaddy Website Builder placeholder**: a
"Launching Soon" hero over stock starfield-and-mountains photography, a generic
serif, a "Contact Us" form, and a `Copyright © 2025` line. Its `meta generator`
reads `Starfield Technologies; Go Daddy Website Builder 8.0.0000`, its favicon is
GoDaddy's default, and its hero video asset is served from `img1.wsimg.com`.

None of it is Aimee's design. So reading tokens off the live site, which is the
normal rule for a `bar-for-*` build, would have produced a page in GoDaddy's
brand, not Aimee's.

Their real, designed identity is on LinkedIn, and that is what was read.

## Sources

| Surface | URL |
|---|---|
| Company page | `linkedin.com/company/aimeebusiness` |
| Profile cover, the "Hi, I'm Aimee." wordmark | Shahar Marienberg's profile banner |
| Logo tile, profile cover, two feed creatives | `media.licdn.com` originals |

Every hex below was **sampled from the downloaded image files** with `sharp`,
not eyedropped off a screenshot.

> **Careful:** `linkedin.com/company/aimee` is a **different company** (teal
> logo, founded 2015, `getaimee.com`, Advertising Services). Aimee-the-Moveo-
> company is `aimeebusiness`. Do not link the wrong one.

## Tokens

| Token | Hex | Sampled from |
|---|---|---|
| `--aimee-blue` | `#08319D` | the flat brand card, uniform across the whole canvas |
| `--aimee-blue-bright` | `#3E73F7` | logo tile, bright corner |
| `--aimee-blue-deep` | `#0A309D` | logo tile, deep corner |
| `--aimee-coral` | `#E88858` | dominant warm pixel: headline text and the "A" mark |
| `--aimee-coral-ink` | `#B5522A` | darkened for AA, see below |
| `--aimee-sky` | `#6EA6C7` | profile cover, cool end |
| `--aimee-sand` | `#C38E5C` | profile cover, warm end |
| `--aimee-mauve` | `#57557A` | mesh-gradient midpoint, "Meet Alex." card |

### The contrast split

White on `--aimee-blue` is **10.84:1**. Coral on blue is **4.18:1**, fine for
large display type, which is exactly how Aimee uses it. But coral on white is
**2.59:1 and fails AA**. So the coral is split in two: `--aimee-coral` is
decorative and large-display only, and `--aimee-coral-ink` (**4.99:1** on white)
carries coral text on light surfaces. Do not substitute one for the other.

## Typography

Their display face, read off the "Hi, I'm Aimee." cover at full resolution, is a
**Futura-line geometric sans set light and wide**: pointed apex on the A,
perfectly circular `e` with a horizontal bar, fully round `m` arches, uniform
stroke weight, generous tracking. **Jost** is the closest free Futura revival and
is used at weight 500 for display. Inter carries body copy.

## Devices carried over

1. **The full stop.** Every Aimee line ends in a period, and the period is set in
   the accent: "Hi, I'm Aimee.", "Meet Alex.", "אתה רק צריך אותי." Every heading
   here ends in a coral period. This is their most repeatable device.
2. **The grainy mesh gradient**, blue through mauve into sand, finished with real
   film grain rather than a clean CSS gradient.
3. **The arch "A"**, redrawn from scratch in `Marks.tsx`: splayed legs, curved
   apex, no crossbar. Their PNG is never shipped.
4. **The four-point sparkle** they set as the dot on the "i", reused here as the
   list marker.

## The mountains

`hireaimee.com`'s placeholder hero is a stock photograph of a starfield over
mountains reflected in a lake. It is not ours to ship, so the composition is
**redrawn from scratch** as inline SVG in `Centerpiece.tsx`, in Aimee's sampled
palette, and merged with the orchestration diagram the page needs anyway: the
ridge is one continuous path, the peaks are the stages of a run, and the
reflection underneath is the record of what the run did.

## Not reused

No Aimee image, font file, icon or copy line is shipped in this repo. Company
name and brand styling are used nominatively to address them. The page is
`noindex` and shared by direct link only.
