# Casa Brigantè · Website

The public home of The Commencement LLC. Static site: plain HTML/CSS/vanilla JS, no build step, no dependencies.

## Current version
Publishing-first institution with direct commerce. Production domain: **casabrigante.com** (served by GitHub Pages; `CNAME` file in this repo attaches it).

## Active divisions (public)
- **Books** — the catalog. E-books and standard paperbacks link to Amazon; **signed copies sell directly** via Stripe.
- **Plug & Play** — direct store: a configured streaming device and a setup & support service (Stripe).
- **HAWS** — apparel. First release *The Cipher* is live, sold and fulfilled through Fourthwall (haws-shop.fourthwall.com).
- **Audio Dramas** — brand-holding page, currently **Coming Soon**.
- **Chronicle** — institutional writing (one essay; homepage-surfaced).
- **The House** (About), **Inquiries** (contact), Privacy, Terms.

Dormant / not public: **The Commencement Music** (archived under `_archive/music/`, redirect stubs left in place; do not reactivate without direction).

## Payments
Stripe account: **The Commencement** (`acct_1Ugw4oJ2OEWJCjHV`), live mode, charges + payouts enabled. Buy buttons are public Stripe Payment Link URLs — **no secret keys live in this repo**. Prices and links are managed in Stripe; do not edit the `buy.stripe.com` URLs or amounts in the HTML without updating Stripe to match.

## Run it locally
1. Open this folder in VS Code.
2. Right-click `index.html` → "Open with Live Server."

## Deploy
GitHub Pages, repo `TheCommencement/Casa_Brigante_Website_v2_0_3`, branch `main`, path `/`. Deploy by replacing the repo files with this build (keep `CNAME`), then commit + sync. The custom domain also needs DNS pointed at GitHub Pages (see CLAUDE.md go-live notes).

## Files
- `index.html` … homepage
- `404.html` … custom not-found page
- `styles.css` … all design tokens at the top; never add values outside them
- `app.js` … mobile nav + scroll reveals
- `CNAME` … custom domain (casabrigante.com)
- `CLAUDE.md` … working log + design/voice rules; read before changing anything
- `assets/` … covers, brand marks
- `_archive/` … preserved dormant work (music); not linked, not published in nav

## Work on it with Claude
Open this folder in VS Code, run `claude`. It reads `CLAUDE.md` automatically (voice rules, banned words, design laws, change log).
