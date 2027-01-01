## Brand audit fixes (founder, 22 Dec 2026, "fix all fixes"; LIVE)
- NAME SPELLING: the founder ruled Briganté (acute é) is correct, matching the book covers and @ariesbrigante. Every Brigantè in site text (Casa Briganté, Briganté Originals, Aries Briganté, meta, alt) changed to Briganté. Image assets still show the old grave accent and need regenerating: CB_Wordmark_Gold_v2.png (footer), the A Pimp's Funeral poster credit line, CB header icon arc text.
- A Pimp's Funeral page: pull line "Not every funeral requires a body." removed (it spoiled the series ending). Ascendant Soundworks removed from public credits (homepage, Originals, APF page, Affirmations); about.html entity list untouched.
- Homepage About paragraph rewritten (no entity list).
- Newsletter disclosure everywhere: "Reply to unsubscribe" replaced with unsubscribe-from-any-email or through Inquiries; privacy.html matches. When sending starts, every email needs a working unsubscribe link and a mailing address.
- Footer on every page now carries Instagram links (Casa, Aries, HAWS); this reverses the earlier no-social-links rule, by founder direction. haws.html has a Follow HAWS on Instagram line under the store link.
- Quick Store: em dashes removed from product titles (HAWS 0NN | Line), 005 and 006 normalized; leggings repriced 42.12 to 42.99 (revenue about $12.87, below the $15 to $22 target). Renaming titles does not change Quick Store URLs; stale slugs (leggings, 005, 006, 016) remain and only change by duplicating a listing.

## HAWS 016 (founder, 7 Dec 2026; LIVE)
- New piece 016 Her Ambition Was Savage, The Statement: Comfort Colors 6014 black, front type print (HER / AMBITION / WAS / SAVAGE, Cormorant Garamond, H A W S white, rest grey), back print (founder design, 7 Dec): spaced HAWS wordmark over a celestial emblem (crescent, four-point star, small circle on a vertical line with dots), 11.5 in wide, about 2.8 in below the collar; file HAWS-016-back-emblem.png in the Printful library. Back images on the site are local (assets/images/haws-016-back-{model,flat}.jpg) because Printful's editor mockups rendered the back blank. $54.99, S to 3XL. Quick Store /product/haws-016-her-ambition-was-savage-the-statement (template duplicated from 015). Section #her-ambition-was-savage-statement after 015; hero "Latest drop" link now points to it. 015 (October's Change companion) unchanged. Images are Quick Store CDN mockups (front, back).

## BRIGANTÈ ORIGINALS consolidation (founder brief "BRIGANTÈ ORIGINALS CONSOLIDATION", 2 December 2026; LIVE)
- Books and Original Productions are now one consumer brand: Brigantè Originals (tagline "Words Are Only the Beginning."). New page brigante-originals.html, built from the old books.html (same hero, catalog rows, signed-edition Stripe links, closing note with the Excelsa Cornua line).
- Order on the page: hero, Published Works (four available titles, "Available now" line), Signed editions, Forthcoming (dual feature: Bury Me in Tucson, Forthcoming Novel, March 2, 2027, links to its book page; A Pimp's Funeral, An Original Production, Coming Soon, approved key art a-pimps-funeral.jpg uncropped, approved copy moved over), Built to Last. Published list comes first so forthcoming never sits in front of purchase.
- A Pimp's Funeral is never labeled audio drama, series, film or novel. No dates, trailers or preorders for it. Ascendant Soundworks no longer named on public pages (about.html entity list untouched).
- Nav (header, mobile, footer, every page): Brigantè Originals / HAWS / Plug & Play / Inquiries. Original Productions removed.
- Redirect stubs (meta refresh 0 + JS replace + canonical + noindex): books.html -> brigante-originals.html; original-productions.html, audio-dramas.html, studio.html -> brigante-originals.html#a-pimps-funeral. Book page URLs unchanged.
- index.html: Books eyebrow now Brigantè Originals; section 5 (ASW logo + Original Productions) replaced by a short Brigantè Originals forthcoming teaser linking to #forthcoming.
- CSS: .orig-* block appended. Cache 20261202c on every page.
- No sitemap.xml existed; none added.
- UPDATE (founder, 2 Dec 2026): every published title now has four buttons, in this order, on its book page and its row on brigante-originals.html: Paperback (Amazon), Paperback $19.99 direct from the author (new Stripe links, US shipping, live mode: OC 00w28s07gbyU3Fd9Bn5gc0e, WLWE 00weVedY6gTeejR8xj5gc0f, L2TL 4gM00kaLU5aw5NlfZL5gc0g, ASSW 4gM5kE2fo7iE3FdaFr5gc0h), Signed Copy $29.99, Kindle. Catalog rows are no longer whole-row links (.cat-row-buy). Hero title gets a soft dark scrim over the estate watermark. A Pimp's Funeral art replaced with the founder's new rainy noir poster, assets/images/a-pimps-funeral-poster.webp (420x630 webp from his 1024x1536 PNG; the poster's own top line names Ascendant Soundworks, left as supplied). Founder: no date on the Bury Me in Tucson book page. Cache 20261202d. (author paperback)

## New pieces (founder, 2 Dec 2026): two fisherman beanies, $29.99, black, one size
- 011 Heaven Above, Wolves Surround (/product/haws-heaven-above-wolves-surround-beanie) and 012 Hush And Watch Stars (/product/haws-hush-and-watch-stars-beanie). Section #headwear after outerwear. Images haws-beanie-{wolves,stars}.webp from the Quick Store mockup (one view each).

## Follow-ups (founder, 2 Dec 2026, later)
- Bury Me in Tucson: no release date anywhere on the site (Originals feature reads Coming Soon; homepage teaser and JSON-LD date removed).
- haws.html: the five drop headers (roman numeral, eyebrow like "The set", collection name such as The Alchemy of Her, note) are gone. Each piece is just its HAWS line as the title, numbered 001 to 010 in page order (.drop-release). Do not reintroduce collection names or roman numerals.

## HAWS cleanup (founder, 2 Dec 2026, "fix whatever's left"; LIVE)
- Healing Ain't Weak Shit tees (Forest and Cream Ink): back crest moved about 1.4 in lower in Quick Store (empty bottom cropped, same size). Site back photos (haws-higher-self-{forest,cream}-{model,flat}-back.webp) regenerated via the Printful mockup API with the lower placement.
- Heretic baby tee Quick Store listing: mockups republished with one woman model only (front, back, both sides). Male model removed.
- Store titles without em dashes: "The Order Varsity Jacket | High Awareness, Wild Spirit" (URL unchanged, /product/haws-the-order-varsity-jacket) and the hidden original sherpa "Her Authority Wears Silence | Sherpa Jacket".
- PR #17 (old Fourthwall Hidden Angels gallery) closed as superseded; branch kept.
- Still open: L and XL back on the sherpa when the maker restocks.

## HAWS identity refinement (founder directive "HAWS Brand Identity, Website Refinement & Product Integration", 2 December 2026; LIVE)
- HERO: permanent headline "High Above What's Standard." (keep the contraction; exact acronym). Under it, #haws-tagline picks one of three at random per page load and holds it (inline script, no animation): Here Art Wears Souls. / Here Art Wears Skin. / High Art. Wild Souls. The old intro lede is removed. The headline is a statement, not the fixed definition of HAWS.
- MEANING BUTTON: data-meanings now holds the founder's 80-entry library (every entry exactly four words, initials H A W S; entry 16 replaced with "Heaven Ain't Without Sin"). Shuffle bag: random on load, no immediate repeat, full pass before repeats, last shown kept in localStorage (try/catch). No-JS text: Hidden Angels Walk Silently. Profanity in the library is founder approved; do not censor.
- PRODUCT TITLES: each piece's HAWS interpretation is its title (h3.drop-name), garment category beneath (.drop-garment), then price. Titles follow the words printed or stitched on the garment: Her Ambition Wears Silk (bra), Hold Ambition Without Shame (leggings, nothing printed, founder example), Heaven Answers Wild Souls (Golden baby tee AND snapback, both carry the line, shown as the Wild Souls pair), Her Ambition Wields Sovereignty (Heretic baby tee), Her Ambition Always Wins (hoodie), Healing Ain't Weak Shit (Higher Self tee, Forest Ink and Cream Ink), High Awareness, Wild Spirit (varsity, printed on the back), Her Authority Wears Silence (sherpa, founder's store title). Quick Store product titles were not renamed (renaming can change product URLs).
- SECTIONS: I The Alchemy of Her, II Wild Souls, III Sovereign, IV The Higher Self, V Order and Silence (outerwear).
- NEW PIECES from the Quick Store: varsity (AWDis JH043 Unisex Heavyweight Letterman Jacket, black body, heather grey sleeves, S to 3XL, $119.99, /product/haws-the-order-varsity-jacket) and sherpa (Stanley/Stella STJU248 Unisex Relaxed Fit Brooker Sherpa Jacket, black, $139.99). L and XL went supplier out of stock on 2 Dec 2026 and Quick Store cannot remove sizes from a live listing, so the listing was duplicated without L and XL as /product/her-authority-wears-silence-unisex-sherpa-jacket and the original (/product/haws-her-authority-wears-silence-sherpa, #1295362) was hidden, not deleted. When L and XL restock, re-add them by duplicating again or unhide the original. Images: haws-{varsity,sherpa}-{front,back}.webp (flat mockups, no models).
- GENDER: baby tees, bra and leggings shown only on women. Heretic and Golden baby tee model shots regenerated through the Printful mockup generator with women models (the Quick Store default included a male model). Hoodie, Higher Self, varsity and sherpa are unisex.
- SHUT DOWN 2 Dec 2026 (founder approved): five Fourthwall HAWS products archived; six ram-bra Stripe payment links deactivated (books and Plug & Play links untouched); haws-orders GitHub Action disabled; PR #15 closed. PR #17 (old Hidden Angels gallery) left open for the founder.
- CAPTION under the rotating meaning (founder, 2 Dec 2026): "HAWS means something different every time." replaced with "Tap for another truth." on touch screens and "Click for another truth." on mouse/trackpad (spans .note-touch / .note-pointer, switched by @media (hover:hover) and (pointer:fine); no JS).
- REMOVED (founder, 2 Dec 2026, "no presentation just do the sales listing"): the "Apparel" category line and the drop-index nav (I to V) under the holding block. The page goes straight from the store link into the pieces.
- Cache version 20261202b on every page (was 20261202a). index.html HAWS teaser now reads High Above What's Standard.

## HAWS rebuilt on Printful Quick Store (founder directive "HAWS PRODUCT DEVELOPMENT & PRODUCTION DIRECTIVE", 1 December 2026; LIVE, founder authorized: "full control to put everything on the site and go live")
- Founder and COO: Shop buttons send buyers straight to Printful. Store: https://haws.printful.me/ (Printful Quick Store id 19166003, US shipping only, Printful is seller of record and handles tax, checkout, shipping, returns; earnings land in the Printful wallet).
- haws.html rebuilt from scratch: hero kept, holding block kept (wordmark, rotating meaning), new intro, index of four parts, an "Enter the HAWS store" line, then four .drop sections, each piece with a four-view gallery, a gold italic meaning line (.drop-meaning, new CSS), specs, price, and a Shop button to its Printful product page. The Fourthwall releases (The Cipher, The Twelfth Order, Heaven Awaits Within Souls, Hidden Angels) are no longer on the page; their images stay in assets/images for now.
- Pieces, product slugs on haws.printful.me/product/, prices:
  I The Alchemy of Her: sports bra (the-alchemy-of-her-sports-bra-her-ambition-wears-silk, $48, 2XL $50, XS to 2XL) and leggings (the-alchemy-of-her-leggings-her-ambition-wears-silk, $50, XS to XL). Her Ambition Wears Silk.
  II Sovereign and Golden: The Heretic Baby Tee (the-heretic-baby-tee-her-ambition-wields-sovereignty, Her Ambition Wields Sovereignty) and The Golden Wild Soul Baby Tee (the-golden-wild-soul-baby-tee). True all-over-print crop tees, $39 to $43, XS to 3XL.
  III The Higher Self Tee: Forest Ink on Watermelon or Ivory (the-higher-self-tee-forest-ink) and Cream Ink on Blue Spruce or Pepper (the-higher-self-tee-cream-ink), garment dyed heavyweight tee, from $39, S to 4XL. Page copy does not print the founder line Healing Ain't Weak Shit; the garment does.
  IV The Ambition Hoodie (the-ambition-hoodie-her-ambition-always-wins, Her Ambition Always Wins, Black or White, from $65, S to 3XL) and The Wild Souls Snapback (the-wild-souls-snapback-heaven-answers-wild-souls, Heaven Answers Wild Souls, Spruce or Black, white embroidery, $42). The snapback is headwear by founder direction, superseding the 29 November note against headwear.
- Earnings per sale about $17 to $22; prices live in Printful (Quick Store pricing). If they change there, update haws.html.
- Images: assets/images/haws-{alchemy-bra,alchemy-leggings,heretic,golden-wild-soul,higher-self-forest,higher-self-cream,ambition-hoodie}-{model-front,model-back,flat-front,flat-back}.webp and haws-wild-souls-snapback-{front,back,three-quarter,side}.webp, 720x960, from Printful mockups (models chosen for range).
- index.html HAWS teaser and terms.html HAWS line now name Printful instead of Fourthwall. Cache version bumped to 20261201a on every page.
- STILL OPEN (founder to decide): archive the Fourthwall HAWS products and close haws-shop.fourthwall.com; close PR #15; disable the haws-orders GitHub Action and the old ram-bra Stripe payment links (that bridge is replaced by Quick Store checkout).

## HAWS: Hidden Angels Walk Silently
Replace the first boxy tee with ivory and black front print studies. The crop tee keeps its Fourthwall listing. Checkout for the new tee awaits approved pricing and verified order links.

## CACHE BUSTING (30 November 2026)
GitHub Pages serves CSS and JS with a 10-minute browser cache, so after a deploy a visitor could get new HTML with old styles (the HAWS wordmark showed as tiny unstyled text). Every page now links styles.css?v=20261130b and app.js?v=20261130b. RULE: whenever styles.css or app.js changes, bump the ?v= value on every page in the same commit.

## HAWS wordmark (founder, 30 November 2026: "maybe just the words HAWS for now")
- The horned "A" logo (HAWS_Logo_Primary_v2.png) is retired from the site for now; the founder is working on a softer, more universal mark. In its place: the word HAWS typeset in Cormorant Garamond 500, tracked wide (.34em), ivory, with a short gold-deep rule beneath (.haws-wordmark). Used on haws.html (holding block) and index.html (HAWS section, .haws-wordmark-sm). Live text, so it is crisp at any size and reads to screen readers. The PNG logo files stay in assets/brand/ for the record.
- haws.html body now carries class page-haws; the site-wide estate watermark (body::before) is hidden on that page only so the garments carry it. Every other page keeps the watermark.
- When the founder's new mark exists, swap .haws-wordmark for it in those two places.

## HAWS drops lookbook redesign (founder brief "HAWS WEBSITE REDESIGN", 30 November 2026; LIVE, founder authorized: "go ahead with everything")
- POSITION: contemporary women's streetwear, restrained. The AI fantasy illustrations (goddess, serpents, all-seeing eye, violet stars) are retired from the page. New marks are typographic and geometric, drawn in code (Cormorant Garamond + tracked Inter, the site's own faces) in antique gold, ivory, ink, and one burgundy point.
- MARKS: the ram (two log-spiral horns, short stem, small ring: reads as Aries and the cipher), the circumpunct (the cipher), the Supreme Mathematics dial (0 Cipher, then Knowledge through Born), the numeral XII, and the HEAVEN / AWAITS / WITHIN / SOULS acrostic with gold initials. Fronts are small; backs carry the larger statement.
- PRODUCTION ART: assets/haws-artwork/HAWS_{I1,I2,II1,II2,III1}_*_{front,back}.png (300 dpi, transparent). Uploaded to the Fourthwall media library.
- FOURTHWALL (all created HIDDEN; nothing published, no existing product changed):
  Release I No. 1 The Cipher Tee (Comfort Colors 3023CL, Ivory/White, S to 2XL) slug the-cipher-tee, id 1bb24266.
  Release I No. 2 The Cipher Crop Tee (AS Colour 4062, Black, XS to 2XL) slug the-cipher-crop-tee, id 0bc5126a.
  Release II No. 1 The Twelfth Order Crop Hoodie (Bella+Canvas 7502, Black, S to 2XL) slug the-twelfth-order-crop-hoodie, id c8ae5b5d.
  Release II No. 2 The Twelfth Order Tee (3023CL, Pepper/Black, S to 2XL) slug the-twelfth-order-tee, id f1ac7822.
  Release III No. 1 Heaven Awaits Within Souls Tee (3023CL, Black, S to 2XL) slug heaven-awaits-within-souls-tee, id 8c6f6eae.
  Prices (founder approved): tees $40 ($42 in 2XL), crop tee $44, crop hoodie $58 ($60 in 2XL). About $19 margin each. All five PUBLIC on 30 November 2026.
- haws.html: new hero ("Marked, then left alone."), holding block kept (logo, rotating meaning) with a new intro and a release index (I, II, III). Each release is a .drop section: gold numeral, eyebrow ("The first release" etc.), italic title, release note, then pieces. Each piece: a four-view gallery (model front and back, flat front and back) and a sticky detail column with release number, name, front and back artwork plates, description, a Garment / Colors / Sizes list, price, and the order button. Mobile: one column, gallery becomes a horizontal swipe row. One closing Fourthwall note.
- Images: assets/images/haws-{r1-cipher-tee,r1-cipher-crop,r2-twelfth-hoodie,r2-twelfth-tee,r3-heaven-tee}-{model-front,model-back,flat-front,flat-back,art-front,art-back}.webp. Every model is a woman.
- CSS: appended .drop-* block (tokens only, reduced motion respected). The old .cipher-* lookbook styles and the haws-the-cipher-*, haws-the-twelfth-order-*, haws-heaven-awaits-* images are now unused; kept until the old products are archived.
- GO-LIVE (done 30 November 2026): five new products published at rounded prices, this branch merged, the six previous HAWS products archived (The Cipher women's oversized, unisex box tee, and hoodie; The Twelfth Order box hoodie; Heaven Awaits Within Souls women's and men's tees). Their old URLs no longer sell.
- VERIFIED: no em dashes, banned-word scan clear, renders checked at 1440 and 390.

## HAWS refresh (founder, 29 November 2026, "approach this as a real fashion designer")
- THE CIPHER tees are now WHITE (women's oversized $40, unisex box tee $42). Founder disliked them on black. Same print placement; same Fourthwall links. The Cipher hoodie stays black. Site photos: haws-the-cipher-{womens,unisex}-white-model-{front,back}.webp.
- THE TWELFTH ORDER is now a black heavyweight box hoodie ($58, S to 3XL), replacing the racerback tank (archived). Ram large across the back, eye emblem small at the left chest. Link: /products/the-twelfth-order-heavyweight-box-hoodie. On the page, the ram is captioned "Back print" and the eye "Chest emblem". Photos: haws-the-twelfth-order-hoodie-model-{front,back}.webp.
- HEAVEN AWAITS WITHIN SOULS men's classic tee: Fourthwall only has women models for that blank, so the Men's row uses flat-lay product shots on the studio backdrop (haws-heaven-awaits-mens-flat-{front,back}.webp). Never show a "Men's" product on a woman.
- CSS: .cipher-art-pair and .cipher-art-heaven replaced by one modifier, .cipher-art-lead (first print larger, second smaller). Meta description lists all three releases.

## HAWS: Heaven Awaits Within Souls (founder, 29 November 2026)
- Third HAWS release. Goddess emblem front, crowned ram crest back. Founder art had a painted-in fake checkerboard; it was cut out before printing.
- Fourthwall: "HEAVEN AWAITS WITHIN SOULS · Women's Oversized Tee" (Comfort Colors 3023CL, black or white, S to 2XL, $40 / $42 2XL, cost $20.90 / $22.90) and "HEAVEN AWAITS WITHIN SOULS · Men's Classic Tee" (Bella+Canvas 3001, black or white, XS to 5XL, $35 S to XL rising to $43 at 5XL, cost $17.70 up). Links: /products/heaven-awaits-within-souls-womens-oversized-tee and /products/heaven-awaits-within-souls-mens-classic-tee on haws-shop.fourthwall.com.
- haws.html: section #heaven-awaits-within-souls after #the-twelfth-order, same pattern, two lookbook rows. Images: assets/images/haws-heaven-awaits-print-{front,back}{,-full}.webp, haws-heaven-awaits-{womens,mens}-model-{front,back}.webp. CSS: .cipher-art-heaven (front print wider than the back crest; tokens only).

## HAWS: The Twelfth Order (founder, 29 November 2026)
- Second HAWS release. Founder asked for a women's sports bra; Fourthwall's catalog has none, so it is the Next Level 1533 women's racerback tank in black (founder gave full control). Ram emblem front, eye emblem back. The founder's art misspelled "THE TWELFTITH ORDER"; corrected to "THE TWELFTH ORDER" in the print file.
- Fourthwall: "THE TWELFTH ORDER · Women's Racerback Tank", $35 (XS to XL), $37 (2XL), Fourthwall cost $17.40 / $19.40. Link: https://haws-shop.fourthwall.com/products/the-twelfth-order-womens-racerback-tank
- haws.html: new section #the-twelfth-order after #the-cipher, same pattern (print pair with full-size links, intro, one lookbook row with model front/back and the order button). Images: assets/images/haws-the-twelfth-order-print-{front,back}{,-full}.webp and haws-the-twelfth-order-tank-model-{front,back}.webp (Fourthwall renders, 720x960). CSS: .cipher-art-pair modifier for two equal portrait prints (tokens only).

## HAWS cleanups (founder, 29 November 2026)
- LOGO: HAWS_Logo_Primary_v2.png = v1 with the "HORNS ASCENDENT WAR SOCIETY" tagline line cut out and the bottom flourish moved up (274x245). haws.html and index.html point to v2; v1 kept for the record. Do not reintroduce a fixed expansion anywhere.
- TERMS: terms.html carries a HAWS/Fourthwall line before the closing paragraph.
- ASW LOGO: ASW_Logo_Primary_v3.png = v2 with a stray "01" erased from the top-left corner of the image. index.html and original-productions.html point to v3.
- REPO CLEANUP: a founder commit on 29 November 2026 ("nrewfinalnewwerv7") accidentally added 568 duplicate files (" - Copy" files and a nested Casa_Brigante_Website_v2_0_3 folder) from unzipping a site zip inside the repo. Removed. To update locally, Sync/Pull in VS Code; never unzip a site zip inside the repo folder.
- FOURTHWALL: product names no longer use em dashes (THE CIPHER, then the garment name, separated by a middle dot).

## HAWS rotating meaning (founder, 29 November 2026)
Founder: HAWS should "stand for something different every time it's used." Chosen approach: on haws.html, directly under the HAWS logo, a line shows one of 20 founder-written expansions at random on each visit (never the same one twice in a row; last index kept in localStorage, wrapped in try/catch). Selecting the line shows another. No-JS fallback: "Higher Awareness Worldwide". Small caption: "HAWS means something different every time." Logo alt text is now just "HAWS" (the old "Horns Ascendent War Society" is retired). The 20 meanings live in the data-meanings attribute on .haws-meaning; edit them there.
LEXICON EXCEPTION: three founder meanings use "Hustle" (banned word). They are the founder's own brand lines, kept verbatim as a scoped exception for this rotating line only. Title case is used for the expansions because they are acronyms.
Fourthwall product and collection descriptions no longer name an expansion (they say "the first piece from HAWS."), which also removed an em dash there.
CSS: .haws-meaning / .haws-meaning-note (tokens only; reduced motion respected).

## VAULT 12 REMOVED (founder, 29 November 2026; "remove all mention of Vault 12, shoes and hats, footwear")
- Vault 12 link removed from header, mobile, and footer nav on every page (including _archive/music pages).
- vault-12.html replaced with a redirect stub to index.html (noindex), per the house rule that old URLs stay as redirect stubs.
- index.html HAWS teaser: "Apparel, headwear, and footwear under the HAWS mark." -> "Apparel under the HAWS mark, beginning with The Cipher."
- styles.css: removed the Vault 12 V1 and V2 blocks (.vault-*).
- README.md updated. Do not reintroduce footwear or headwear anywhere without the founder's direction.

## HAWS V3, The Cipher first release (founder-approved 29 November 2026; deployed to main)
Founder: "put it on the website cleanly in the haws section". HAWS now carries its first live release, sold through Fourthwall (store haws-shop.fourthwall.com, LIVE).
- haws.html: new section #the-cipher between the holding block and the concepts. Eyebrow "The first release", italic title, editorial intro, a lookbook of three rows (alternating sides; stacked on mobile), each with front + back MODEL photos (Fourthwall model mockups, permitted on our own site to promote the Fourthwall shop; assets/images/haws-the-cipher-{womens,unisex,hoodie}-model-{front,back}.webp; founder asked for models in the shirts, not flat print art) and a detail column with name, fabric line, price, and button reusing .concept-eyebrow + .concept-desc + .pp-price + .book-btn: Women's Oversized tee $40, Unisex Box tee $42, Box hoodie $58 (2XL and up priced higher on Fourthwall). CTAs "Order the tee" / "Order the hoodie" follow the Plug & Play "Order the device" precedent. Closing note names Fourthwall as checkout, shipping, and order-questions partner.
- Product URLs: https://haws-shop.fourthwall.com/products/the-cipher-womens-oversized-heavyweight-tee, /products/the-cipher-unisex-heavyweight-box-tee, /products/the-cipher-heavyweight-box-hoodie. Collection: /collections/the-cipher. Prices live in Fourthwall; if they change there, update haws.html to match.
- Concepts section (Identity, Statement Piece, Essential + Coming Soon badge) REMOVED at the founder's request; HAWS now shows only The Cipher. The .concept-tees / .tee-* SVG styles in styles.css are now unused but kept (concept-eyebrow and concept-desc are still used by the lookbook). Holding intro and meta descriptions reworded for the release.
- ARTWORK BLOCK (founder: "images of the cipher on the page separate from the models and shirts"): under the title, the flat front and back prints shown large (assets/images/haws-the-cipher-print-{front,back}.webp), each linking to a full-size file (-full.webp) in a new tab, captions "Front print" / "Back print", a small "Select either print to see it at full size." note; then the intro, then eyebrow "The pieces" above the lookbook. CSS .cipher-art / .cipher-fig / .cipher-zoom / .cipher-zoom-note / .cipher-subhead (tokens only, reduced-motion respected).
- CSS: appended scoped .cipher-lookbook / .cipher-look / .cipher-photos / .cipher-photo / .cipher-detail / .cipher-name (tokens only; hairline dividers use --border). No new colors or fonts.
- VERIFIED: no em dashes, banned-word scan clear on haws.html, renders checked at 1440 and 390 (single column on mobile, no overflow).
- RESOLVED (29 November 2026): (1) HAWS expansion: no single fixed expansion. The site rotates 20 founder meanings (see HAWS rotating meaning); the logo is now HAWS_Logo_Primary_v2.png with the "Horns Ascendent War Society" tagline removed; Fourthwall copy says only "HAWS". (2) terms.html now has a founder-approved line: HAWS orders are sold, fulfilled, and returned through Fourthwall under its own terms.

## ORIGINAL PRODUCTIONS revamp (Ascendant Soundworks) + A Pimp's Funeral (founder brief; local only, NOT deployed)
Repositioned the former "Audio Dramas" section as a narrative PRODUCTION STUDIO (audio + visual), not audio-only.
- NAV LABEL: "Audio Dramas" -> "Original Productions" on all pages. FILE RENAMED audio-dramas.html -> original-productions.html (founder-approved); all hrefs updated; audio-dramas.html left as a redirect stub -> original-productions.html (old links safe).
- audio-dramas.html rebuilt: hero "Original stories. Immersive worlds. Distinctive productions." + studio lede; ASW logo + "The studio / A narrative production studio." intro; "The first property / In development."; featured A Pimp's Funeral block; closing slate line. Old audio-only copy ("Written for the ear...", "Precision in every frequency", Coming Soon badge) removed.
- A PIMP'S FUNERAL: Original Crime Drama · In Development. Approved copy used (em dash swapped to comma per house rule). Subtitle "The Business of Sin" REMOVED (founder: hold until further along). Fine print states concept positioning, not in production/available. NOT labeled an official poster.
- ART: assets/images/a-pimps-funeral-art.svg (new) — clean neo-noir fallen-crown motif, gold on transparent, NO embedded text (standalone reusable). Same crown inlined in the feature panel; title rendered in website typography (Cormorant Garamond). Avoided all banned imagery (no cartoonish/pimp/money/costume/sexualized/AI-collage).
- CSS: appended scoped .apf-* (tokens only; neo-noir gradient panel + crown + poster typographic treatment).
- homepage #audio teaser updated to Original Productions + A Pimp's Funeral mention; CTA "Enter the studio".
VERIFIED: 8 Stripe URLs intact (untouched); no em dashes; no overflow 320/390/768/1440 on audio-dramas + index; no console errors. Domain/CNAME/DNS/Stripe untouched. NOT deployed.
ART: founder supplied his own A Pimp's Funeral key art (2 versions). Primary = funeral collage -> assets/images/a-pimps-funeral.jpg (web-optimized ~487KB); alt = gold-title landscape -> assets/images/a-pimps-funeral-alt.jpg. Placeholder crown SVG + live-typography title removed (art has title baked in). Labeled 'Concept key art', not an official release poster. Crown SVG asset (a-pimps-funeral-art.svg) left in assets, unused.
STILL QUEUED (founder's other briefs, not started): Vault 12 revision, HAWS apparel revision + Fourthwall research, Plug & Play polish, Institutional/"The House" consolidation, Books editorial polish.

## INFRASTRUCTURE: thecasabrigante.com DNS + HTTPS (in progress)
Domain is thecasabrigante.com (Cloudflare registrar/DNS, zone a4f8d5fd0901d806e80ad86dff16b49a). Was pointed to old Cloudflare Pages (casa-brigante.pages.dev). Repointed to GitHub Pages: first via CNAME->thecommencement.github.io (grey cloud), then switched to 4 A records (185.199.108-111.153, grey cloud) because GitHub's cert wouldn't issue for an apex CNAME. GitHub Pages custom domain = thecasabrigante.com, repo Casa_Brigante_Website_v2_0_3. As of this entry: cert still provisioning (https_enforced false). Next: once cert issues, enable Enforce HTTPS. Cloudflare DNS-records LIST via Composio fails (9106) so edits are done by founder in UI.
# ===================================================================
# CURRENT STATE — authoritative as of 2026-11-29 (supersedes any older log entry below that conflicts)
# ===================================================================
VERSION: Casa Brigante V2 — publishing-first institution + direct commerce.
DOMAIN: casabrigante.com (owned by the company). CNAME file in repo. Served by GitHub Pages.
REPO (production): TheCommencement/Casa_Brigante_Website_v2_0_3, branch main, path /. Pages BUILT, HTTPS enforced; custom domain NOT yet attached in Pages settings (attaches when the CNAME-containing build is deployed + DNS is pointed).
PAYMENTS: Stripe account "The Commencement" (acct_1Ugw4oJ2OEWJCjHV), LIVE mode, charges_enabled + payouts_enabled, bank verified, payout schedule = manual. 8 live Payment Links (public buy.stripe.com URLs; NO secret keys in site). Do NOT change the URLs or prices in HTML without changing Stripe to match.
ACTIVE PUBLIC DIVISIONS: Books (signed copies sell direct; ebooks/paperbacks -> Amazon), Plug & Play (device $120 + service $225 holiday/$250 reg), Chronicle, The House, Inquiries, Privacy, Terms.
COMING SOON (no live inventory): Audio Dramas, Bury Me in Tucson. (Vault 12 removed from the site.) HAWS first release (The Cipher) is LIVE via Fourthwall. The three HAWS concepts were removed from the page (founder, 29 November 2026). See the HAWS V3 entry.
DORMANT/ARCHIVED: The Commencement Music -> _archive/music/ + redirect stubs. Do NOT reactivate.
NAV (header, all pages): Books / Original Productions / HAWS / Plug & Play / Inquiries, per the live pages. (Music and Vault 12 removed.)
DEPLOY STATUS: NOT deployed. Site finalized + QA-passed locally. Go-live = deploy build (keep CNAME) + point DNS. Do nothing to DNS/hosting/GitHub without founder approval.

## FINAL PRE-LAUNCH CORRECTION PASS (founder-approved; local only, NOT deployed)
Targeted copy/legal corrections — no redesign, no Stripe changes:
- index.html #about: removed "music" from institutional line -> "books, audio productions, and original brands".
- index.html correspondence section: eyebrow "The newsletter" -> "Correspondence" (no mailing list exists).
- book-bury-me-in-tucson.html: "Join the release list on the Inquiries page" -> "To hear when it releases, contact the house through the Inquiries page."
- books.html Any-2 bundle: added "After checkout, reply to your emailed receipt with the two titles you'd like."
- privacy.html: added Stripe payment-processor disclosure (handles checkout + payment + shipping info; we never see full card number); changed "nothing is passed to anyone else" -> "We do not run a mailing list"; date -> November 2026.
- terms.html: added direct-sales provisions (sold by The Commencement LLC; payment via Stripe; USD; S&H included; US fulfillment by the house; signed/personalized prepared to order; damaged/non-arrival -> replacement or refund via Inquiries); date -> November 2026.
- 404.html: added meta description (SEO).
- README.md: rewritten to current state.
QA: 18 pages x {320,390,768,1440} = 72 renders, 0 overflow, 0 console/page errors; 0 broken links; 8 Stripe URLs intact; legacy redirects all OK; CNAME present; all live-page images have alt; lang on all pages. Residual "music" strings are NOVEL prose only (A Song She Wrote / Bury Me banda music) — correct to keep.
FOUNDER DECISIONS STILL OPEN: (1) $225 Setup&Support holiday special end date (then revert Stripe price to $250 + update page); (2) RESOLVED: founder chose NO returns/refunds. Terms now: all sales final, no returns/refunds; damaged/undelivered -> REPLACEMENT only (not a cash refund, protects Stripe standing); shipping expectation 'most orders ship within about a week' (founder can tighten); (3) go-live: deploy + DNS (A records to 185.199.108-111.153; CNAME www -> thecommencement.github.io).

## FINAL QA PASS — commerce build (ready to deploy)
Full-site sweep after the commerce + coming-soon work: 18 full pages x {320,390,768,1440} = 72 renders, ZERO overflow, ZERO console/page errors. 0 broken links/assets. Stale-language scan CLEAR (no music, no "programmed"/"watch everything"/"fire stick", no href="#", no dead CTAs). Coming Soon present on HAWS, Vault 12, Audio Dramas, Bury Me in Tucson. 8 live Stripe buttons placed (PP x2, books bundles x2, 4 published book pages x2 each via 2 purchase areas; Bury Me = 0). Nav uniform (7 header links, Music absent) on all pages.
STATUS: CASA BRIGANTE V2 (publishing + direct commerce) — QA PASSED / READY TO DEPLOY. Not yet deployed.
GO-LIVE CHECKLIST (needs founder): (1) deploy updated build (manual ritual OR connect GitHub for assisted deploy); (2) live Stripe test purchase then refund; (3) custom domain DNS (domain name still unknown to me — ask founder).
## Audio Dramas -> "Coming Soon" (founder: "audio drama needs to be coming soon")
audio-dramas.html: kept hero + ASW "The practice" / "Precision in every frequency." + production-philosophy paragraphs. After the closing paragraph, added the same understated .book-status "Coming Soon" badge + italic note "The first productions are on the way. Hear first through the Inquiries page." (links inquiries.html; inline sans/smoke styles so it isn't picked up by the editorial-copy last-child serif rule). Verified no overflow 320/390/768/1440, no errors.
VAULT 12: founder asked whether to add shoe/hat inventory now — advised LEAVE as Coming Soon (only sell what ships today; don't split focus before PP/books stores are tested+deployed; Vault's scarcity/"collector's room" identity is stronger as a deliberate drop). No change made; Vault stays Coming Soon. Revisit as a real "Vault drop" (photos + payment links) when pieces are in hand.

## DIRECT COMMERCE BUILT — Stripe Payment Links live (founder-approved; Stripe account connected)
Stripe account: "The Commencement" (acct_1Ugw4oJ2OEWJCjHV), US, live mode. Connected via Composio OAuth. 8 LIVE payment links created (livemode:true), buttons wired into the site. NO secret keys in site code (payment links are public buy.stripe.com URLs). Shipping address collected on all physical items (US).
PLUG & PLAY (plug-and-play.html) — reversed Oct "between availability" dormancy into a 2-product storefront (founder: "plug and play should have inventory... the actual firestick... and the actual service"). Kept hero "Entertainment, simplified." Brand-neutral framing held (NO programmed/watch-everything/unlocked/free-content; "Fire Stick" trademark avoided):
  - Configured Streaming Device $120 (S&H incl) -> https://buy.stripe.com/3cI00kdY6eL65NlfZL5gc00
  - Setup & Support Service $250->$225 holiday -> https://buy.stripe.com/14AbJ25rA5awdfN28V5gc03
BOOKS — signed copies DIRECT (Option A: signed-only direct; ebooks + standard paperbacks stay on Amazon). Signed button is now the gold PRIMARY on each book page; Amazon Paperback demoted to ghost; Kindle ghost. Per-title single signed $29.99 (adjustable qty 1-4), on each of the 4 published book pages (both purchase areas):
  - October's Change -> https://buy.stripe.com/7sY3cwaLUeL64JhbJv5gc02
  - When Love Was Enough -> https://buy.stripe.com/5kQbJ24nw32o5Nl5l75gc01
  - A Song She Wrote -> https://buy.stripe.com/8x2eVeg6eeL63Fd00N5gc04
  - Loyal 2 the Lie -> https://buy.stripe.com/7sYdRa6vEgTedfN7tf5gc06
BOOKS bundles (books.html new "Signed editions / Direct from the author." section):
  - Any 2 Signed Copies $54 (confirmation msg asks buyer to reply with their 2 titles — payment links can't capture a title picker; refine via Dashboard custom field later) -> https://buy.stripe.com/aFa00k7zIfPaejRcNz5gc05
  - Complete Signed Set (all 4) $99 -> https://buy.stripe.com/3cI5kE07gcCY1x57tf5gc07
  - Bury Me in Tucson: NO link (Coming Soon), correct.
CSS: added scoped .pp-grid/.pp-price/.pp-was/.pp-note (tokens only, responsive: 2-up desktop, 1-up <=48rem).
VERIFIED: no overflow (320/390/768/1440) on plug-and-play/books/book pages; no console errors; stripe buttons present (PP=2, books bundles=2, each published book=2, Bury=0).
NOT YET DONE / FOUNDER ACTION (per brief — do NOT claim payments are live until a real production test):
  1. Live test purchase (buy one, confirm money + order + shipping-address capture, then refund in Dashboard).
  2. Site DEPLOYMENT — the buttons are live but the updated SITE isn't deployed yet (GitHub not connected; custom-domain DNS still pending). Customer-facing go-live needs deploy + domain.
  3. Fulfillment: orders land in Stripe Dashboard > Payments (with shipping address). Author signs + ships manually.

## HAWS + Vault 12 -> "Coming Soon" posture (founder-approved: "these can be like bury me in tucson coming soon")
Founder re-opened the Oct dormant lock for these two: shoes/hats (Vault 12) and shirts/apparel (HAWS) have no inventory yet, so present them like the Bury Me in Tucson book-status "Coming Soon" treatment (NOT payment links).
- HAWS (haws.html): after the disciplines line, added understated `.book-status` "Coming Soon" badge (reused the book pattern — smoke, uppercase, letter-spaced) + soft note "The first HAWS pieces are on the way. Hear first through the Inquiries page." (links inquiries.html). Kept hero, logo, disciplines, rule.
- VAULT 12 (vault-12.html): replaced the dormant "The vault is quiet between releases." line with a `.book-status` "Coming Soon" badge + "The next release is on its way. Hear first through the Inquiries page." Kept hero, disciplines, the "finite...gone" statement, rule.
- Reused existing .book-status / .purchase-note classes (no new CSS). Verified: no overflow (320/390/768/1440), no console/page errors on both pages.
NOTE: this intentionally reverses the Oct "intentionally dormant, NOT coming-soon" decision for HAWS/Vault, per founder's explicit direction this session.

## PLUG & PLAY -> becoming a real storefront (founder: "plug and play should have inventory... the actual firestick... and the actual service")
PENDING (blocked on founder input + Stripe): two offerings to sell via Stripe Payment Links — (1) the configured streaming device, (2) the setup service. NOT yet built. Need: real price for each, shipping terms for the device, and Stripe connection.
RISK FLAG (carry forward): the Oct QA deliberately removed "Programmed Fire Sticks / Watch everything / programmed streaming devices" for platform/IP risk (implies unauthorized content access) + Amazon "Fire Stick" trademark. When building the storefront, keep brand-neutral honest framing ("configured streaming device" + "setup & support service"); do NOT reintroduce watch-everything/programmed/unlocked/free-content language. Flag trademark use of "Fire Stick" to founder.

## RESTRUCTURE: The Commencement Music set to DORMANT, removed from public site (founder-approved: "remove music for now")
Scope per founder: MUSIC ONLY. Audio Dramas, HAWS, Vault 12, Plug & Play, Chronicle, Books, legal/contact all LEFT AS-IS.
ARCHIVED (moved, NOT deleted) to /_archive/music/ — creative work preserved:
- Pages: music.html, artist-vanta.html, artist-moon-realm.html, artist-solana-reyes.html
- CSS: vanta.css, moonrealm.css, solana.css
- Assets: images/{vanta,moonrealm,solana}.jpg; brand/{VANTA_Logo_Gothic_v1,VANTA_Logo_Modern_v1,MOONREALM_Logo_Wordmark_v1,SOLANA_Logo_Primary_v1}.png
REDIRECT STUBS at original paths (old/external links don't 404): music.html + 3 artist pages -> meta-refresh to index.html.
NAV: removed "Music" from header (desktop+mobile) and footer across ALL pages. New header nav: Books / Audio Dramas / HAWS / Vault 12 / Plug & Play / The House / Inquiries.
HOMEPAGE: removed section 4 (#music, the "Made after midnight" 3-artist roster). Reflows Books -> Audio Dramas cleanly.
INSTITUTIONAL COPY: dropped "music" as active division — index og:description ("fiction, audio drama, and apparel") and about.html ("books, audio productions, and original brands").
NOT TOUCHED (deliberate): A Song She Wrote book page — "Solana" there is the NOVEL'S PROTAGONIST (character/excerpt), not the artist label. Book stays. Solana may return as a future INDEPENDENT project; not presented as an active artist now.
VERIFIED: 0 broken links, 0 live refs to archived assets, 0 remaining ">Music<" nav, 0 horizontal overflow (320/390/768/1440 on index/about/books), 0 console errors. Redirect stubs confirmed.
PENDING (founder): Stripe Payment Links for direct sales — blocked on Stripe connection + real product/price/fulfillment details (no invented prices). Deployment/custom-domain verification still needs GitHub connection.

## V1 FINAL BLOCKER-FIX PASS — B1–B4 (founder-approved, scoped; build frozen after this)
Implemented ONLY the four QA blockers; no non-blocking polish touched (footer PP parity, Vault 12 homepage parity, Bury-Me release-list wording, CTA polish, asset gaps all deliberately left).
- B1 (styles.css): homepage featured-book mobile overflow. Added `@media (max-width:48rem){.featured-major .featured-book{grid-template-columns:1fr}}` right after the `.featured-major .featured-book` rule (matching specificity) so it collapses to one column on phones. Desktop unchanged (still minmax(300,470)+1fr → measured 470px+658px at 1440).
- B2 (styles.css): book-detail mobile overflow on all 5 book pages via shared CSS. The enrichment rule `.detail-grid{grid-template-columns:minmax(260px,350px) 1fr}` (declared after the 48rem media block) was defeating the collapse; added `@media (max-width:48rem){.detail-grid{grid-template-columns:1fr}}` immediately AFTER it so source order wins. Desktop unchanged (measured 350px+794px at 1440). No book content changed.
- B3 (index.html #plug-and-play): h2 "Set up once. Watch everything." -> "Entertainment, simplified."; body "Programmed streaming devices, training, support, and digital products, handled directly through the counter." -> "Configured streaming devices, prepared for straightforward setup and everyday use." (aligned to the locked PP page's established wording, not a new formulation). Link to plug-and-play.html preserved ("See how it works"). No availability/inventory/counter/support/platform/app/subscription/pricing claims.
- B4 (index.html #haws): "hats" -> "headwear"; CTA "See the pieces" -> "Enter HAWS". Destination (haws.html) and headline ("Cut for work. Kept like the rest of the catalog.") preserved.
VERIFIED post-fix: homepage + all 5 book pages at 320/390/768/1440 = ZERO horizontal overflow; desktop two-track grids intact (unchanged); homepage PP + HAWS links resolve; sitewide rescan CLEAR for "watch everything"/"programmed fire stick"/"programmed streaming"/"programmed"/"see the pieces"/"through the counter"/"the counter"; no new console errors (only sandbox-blocked Google Fonts, environment-only, absent on GitHub Pages). Mobile fixes confirmed visually at 390 (featured-book + book-detail stack single-column; PP/HAWS teasers show new copy).
STATUS: CASA BRIGANTÈ V1 — QA PASSED / READY TO FREEZE. (Not deployed; GitHub untouched.)

## Institutional/contact/legal V1 cleanup — newsletter integrity + entity identification (founder-approved, scoped)
Scope: ONLY the homepage newsletter form, privacy.html, terms.html. No locked pages (HAWS/Vault 12/Audio Dramas/Plug & Play/Chronicle/Books/Music/artists) touched; Inquiries left exactly as-is.
1. NEWSLETTER INTEGRITY (the real problem): the homepage form never transmitted/stored anything — app.js preventDefault'd, then falsely showed "Received. We write rarely, and only with news." and cleared the field, while privacy.html claimed addresses were kept. Fix (no new infra, no 3rd-party provider/backend/API):
   - index.html #correspondence: removed the <form> (email input + "Leave your address" submit + .form-confirm status line). Kept the editorial block intact ("The newsletter / We write rarely. / Only when there is something to say.") and replaced the form with one honest line: "To reach the house, write through the Inquiries page." (links inquiries.html). Composition preserved (two-column .newsletter grid still balanced).
   - app.js: deleted BOTH the preventDefault handler and the false-confirmation block (lines that set "Received..."). No unused newsletter JS remains.
2. PRIVACY (privacy.html): added entity identification "Casa Brigantè is operated by The Commencement LLC."; revised the collection sentence from "If you leave your address for the newsletter or write to us, we keep what you sent..." to "If you write to us, we keep what you sent so we can reply." (now matches actual behavior post-form-removal); removed stale eBay reference (kept Amazon — book pages still link there); added "Last updated: October 2026" (caption-line). No new data practices/tracking/cookies/retention invented.
3. TERMS (terms.html): added "Casa Brigantè is operated by The Commencement LLC."; changed IP ownership from co-owners "Casa Brigantè and The Commencement" to the single entity "The Commencement LLC" (per founder: not separate legal co-owners); removed stale eBay (kept Amazon); added "Last updated: October 2026". No new legal clauses beyond factual consistency.
4. INQUIRIES: unchanged — 5 categories, 5 mailto links all to thecommencement@icloud.com (verified still working). No branded email/phone/address/form/social added.
5. NAMING: no site-wide rewrite. "The Commencement LLC" used only where legal identity matters (Privacy + Terms). Editorial descriptors elsewhere ("public home"/"public institution"/"division") left untouched.
VERIFIED: homepage has no form/#email/.form-confirm and no false-success JS (confirmed absent); Privacy describes only actual collection (email you send in); both legal pages name The Commencement LLC; eBay gone from both legal pages; Amazon remains in both; 5 Inquiries mailto links intact to the one address; no em dashes; desktop + 390 render clean for privacy/terms/inquiries; only console noise is sandbox-blocked Google Fonts.
OUT OF SCOPE — FLAGGED, NOT TOUCHED (future passes): (a) homepage PRE-EXISTING horizontal overflow at 390px in the FEATURED-BOOK section (.featured-book-copy sits ~75px past the right edge); NOT caused by this change (newsletter edit is a later section); needs a homepage mobile pass. (b) homepage still carries STALE teasers inconsistent with now-locked pages — Plug & Play teaser still reads "Set up once. Watch everything." + "Programmed streaming devices, training, support, and digital products, handled directly through the counter." + "See how it works" (the exact platform-risk/availability language just removed from plug-and-play.html), and the homepage retains other pre-refinement section copy. A homepage reconciliation pass is needed before public launch but was outside this approved scope.

## Plug & Play V1 refinement — business-presentation change, established operation between availability (founder-approved)
Per founder: Plug & Play has ACTUALLY sold configured streaming devices before, so it is NOT hypothetical; but at ground zero there is NO confirmed current inventory or active availability. Also: the old copy created two real problems — it implied immediate availability, and "programmed Fire Sticks + watch everything" could be read as promising unauthorized content access (platform/IP risk). V1 fixes the business presentation itself, not just polish. Positioned like Vault 12 (established, currently between availability) but with its own identity.
CHANGES (plug-and-play.html only; no CSS touched; structure/design system preserved):
- HERO h1: "Set up once. Watch everything." -> "Entertainment, simplified." (kills the "everything" content-access promise; centers on simplicity).
- HERO lede: "Programmed Fire Sticks, setup guides, and support, handled directly through the counter." -> "Configured streaming devices, prepared for straightforward setup and everyday use." (brand-neutral "configured streaming devices"; no "programmed"; no Fire Stick; no counter; no present-tense availability/support claim).
- META + OG description: "Programmed streaming devices, setup guides, and support." -> "Configured streaming devices, set up simply. An established Casa Brigantè operation." (removed "Programmed" and the support/guides claims from institutional text too).
- SECTION replaced the "How it works / Three steps." sales flow: new header eyebrow "The operation" + h2 "The work happens before setup."; body para 1 restrained editorial centered on device configuration + straightforward setup + usability ("...streaming devices configured in advance, so the complexity is handled before anyone has to think about it. The aim is a device that is simple to set up and simple to use, with the technical work already done."); closing display-italic line "An established operation, currently between availability."
- REMOVED: the "Order through the counter" eBay CTA (https://www.ebay.com/usr/thecommencementllc) — no confirmed inventory there now; the present-tense "ships with it" / "order ... through the counter" language; the "Watch." step; the placeholder "Training videos and written guides live on this page as they are produced."
HARD CONSTRAINTS HONORED (founder): NO "programmed/jailbroken/unlocked/free/everything"; NO Amazon/Fire TV/Fire Stick/specific streaming platforms/apps/channels/subscriptions; NO jailbreaking/unlocking/piracy/unauthorized-access language; NO describing or implying access to any particular content/services; NO invented products/inventory/pricing/services/warranties/support/release dates/availability; NO "coming soon"; NO generic imagery. Verified by case-insensitive banned-term scan = NONE FOUND.
- Verified: no horizontal overflow at 320/390/768/1440; ZERO CTAs in main (by design); no page/console errors; no em dashes. No other page touched.
OPEN / FLAGGED: no canonical Plug & Play visual/hero asset exists — recorded as a future asset OPPORTUNITY, not a V1 requirement. If/when inventory returns, the live-availability posture + any device wording should get a fresh legal/platform review before going public again.

## Audio Dramas V1 refinement — one-line closing swap (founder-approved, single surgical change)
Per founder: this page keeps its OWN identity (the Ascendant Soundworks production-philosophy section), does NOT mirror HAWS/Vault structure, gets no disciplines row and no CTAs.
PRESERVED EXACTLY (founder-listed): hero "Written for the ear, performed in the dark." + lede "Serialized fiction produced as sound, under the Ascendant Soundworks banner."; the ASW logo (ASW_Logo_Primary_v2.png); "The practice"; "Precision in every frequency."; the entire first production-philosophy paragraph; page structure + design system.
CHANGE (audio-dramas.html, ONE paragraph only, no CSS touched):
- Final paragraph "The first productions arrive when they are ready. Episodes, trailers, and production notes will live here." -> "The first productions arrive when they are ready. Until then, the standard comes before the schedule."
- Reason: old line read as an unfinished container-waiting-to-be-filled placeholder ("will live here"); new line keeps the honest not-yet-available signal but states it as an intentional standard-over-schedule stance. Renders in the existing display-italic :last-child treatment. No "coming soon", no dates, no titles/episodes/characters/platforms/trailers, no availability, no AI/visual-accompaniment mention.
- Verified: no horizontal overflow at 320/390/768/1440; zero CTAs in main (by design); no page/console errors. No other page touched.
OPEN / FLAGGED: no canonical Ascendant Soundworks / Audio Dramas hero or key-art image exists — recorded as a future asset OPPORTUNITY, not a V1 requirement (page reads intentional without it).

## Vault 12 V1 refinement — established collector operation, quiet between releases (founder-approved, scoped)
Per founder: Vault 12 is NOT hypothetical. It is an established Casa Brigantè commerce operation that has previously sold footwear and headwear; it simply has no confirmed inventory available right now. The page must read as an established collector operation BETWEEN RELEASES — not a brand that never launched, and not a storefront pretending inventory exists.
CHANGES (vault-12.html + scoped .vault-* CSS in styles.css, tokens only):
- PRESERVED: hero eyebrow "Vault 12", h1 "The collector's room.", the scarcity/collector philosophy, and "What enters the vault is finite. What leaves it is gone." (elevated to .vault-statement); full design system.
- HERO LEDE brand-neutralized: "Jordan customs, New Era fitteds, and numbered pieces that do not restock." -> "Custom footwear, curated headwear, and numbered pieces that do not restock."
- REMOVED: the three empty product-style division cards (incl. "Jordan customs"/"New Era fitteds" institutional refs); the "Available pieces pass through the counter." line; the "Visit the counter" eBay CTA (no confirmed Vault 12 inventory at that destination right now).
- ADDED: restrained editorial block mirroring the HAWS dormant pattern — eyebrow "The disciplines of Vault 12" + one line "Custom footwear · Curated headwear · Numbered pieces" (display serif, gold middle-dots bound to each word so none leads a wrapped line); the preserved statement in display italic; a quiet status line "The vault is quiet between releases." (signals established + currently-dormant WITHOUT "coming soon", dates, or invented availability); short gold hairline.
- Brand-neutral wording per founder: "custom footwear" (was Jordan customs), "curated headwear" (was New Era fitteds). No products, inventory, pricing, release/restock dates, or availability invented; no "coming soon".
- Verified desktop + mobile: no horizontal overflow at 320/390/768/1440; disciplines render (opacity 1 via reduced-motion); zero CTAs by design; no page/console errors (only external Google Fonts blocked by sandbox, same as every page).
OPEN / FLAGGED (not changed, per founder): Vault 12 has NO canonical visual identity / hero asset and NO Vault 12 logo — recorded as a future asset gap; its absence does not block V1 and no generic imagery/logo was invented.

## HAWS V1 refinement — intentionally dormant brand-holding page (founder-approved, scoped)
Per founder: HAWS is a brand-holding/editorial page, not a storefront; should feel intentionally dormant, not unfinished.
CHANGES (haws.html + scoped .haws-* CSS in styles.css, tokens only):
- PRESERVED: hero "Strength. Brotherhood. Ascension." + lede; HAWS_Logo_Primary_v1.png; full design system.
- REMOVED: the four empty product-style division cards; the "Visit the counter" eBay CTA (no HAWS products at that destination) and the "Selected pieces pass through the counter" line.
- ADDED: restrained editorial presentation of the FUTURE categories — eyebrow "The disciplines of HAWS" + one line "Apparel · Headwear · Footwear · Collections" (display serif, gold middle-dots bound to each word so none leads a wrapped line) + a short gold hairline. No products, dates, collections, pricing, or availability invented; no "coming soon"/"forthcoming" wording (respects the discretion rule).
- Category wording per founder: Headwear (was Hats), Footwear (was Shoes).
- Verified desktop (one line) + mobile (two balanced lines); no horizontal overflow at 320/390/768/1440; no console errors.
- HAWS now has ZERO CTAs by design (dormant page).
RESOLVED: the "Horns Ascendent War Society" wording is retired (see HAWS rotating meaning). Canonical HAWS hero image remains an identified asset gap; its absence no longer makes the page look unfinished.

## Mobile Books hero overflow FIXED (founder-approved, scoped fix only)
Problem: the live-covers Books hero overflowed on phones (5th cover, Bury Me in Tucson, pushed off the right edge) because covers were fixed-height and could not shrink below content width.
Fix (styles.css, @media max-width:48rem ONLY): covers now share the row width (.books-hero-covers a{flex:1 1 0;min-width:0}; img{width:100%;height:auto;aspect-ratio:2/3;max-height:52vh}); added side padding; min-height 74->70vh; text margin -1.2->-1.4rem.
Desktop (>48rem) UNCHANGED and verified (covers still height-driven, 396px at 1440, no overflow).
Verified no horizontal overflow and all 5 covers fully visible + clickable at 320/360/375/390/414/430/768px.
books.html was NOT changed (covers were already clickable <a> links).

## Books hero REBUILT: live clickable covers (founder-directed, supersedes the fanned composite)
Founder quote: "I want the old version... where they were clickable... don't like that they're covering each other, want all shown clearly... I want all my books on the book page to look like [the MOONREALM hero]."
- books.html hero is now a .books-hero component: the five real cover images in a clean non-overlapping row, each a clickable <a> to its book page, fully visible with gold edge + hover lift/glow. Title "The Collection" floats OVER the covers' lower portion (MOONREALM style, z-index above covers, heavy text-shadow), tagline below. Faint estate watermark + gold glow behind.
- The old baked composite books-hero.jpg (fanned/overlapping covers) is REPLACED and no longer referenced. Covers update automatically when files change (e.g., Bury Me in Tucson's real cover).
- Eyebrow line dropped from this hero (nav already says Books; it collided with covers). 
- Tuning dials: .books-hero-text margin-top (overlap amount), .books-hero-covers img height clamp (cover size). 
- DEPARTMENT HERO NOTE UPDATE: the .dept-hero (single full-bleed image) stays the pattern for image-led departments (artists). Books uses the covers-row variant. Apply whichever fits per department.

## VANTA re-finalized (hero + menu card), reapplied cleanly
- vanta_hero.jpg = FORWARD-FACING group (source 2e272768, top cropped to remove baked VANTA title). Focal center 32%. The "looking at each other" shot is NOT the hero (founder: weird as a hero).
- vanta_card.jpg (Music roster thumb) = full group (0edeb8da) PADDED to the card ratio so all four members show; Elara was being cut off before. .roster-card img object-position centered.

## VANTA finalized (bug fix + new photos)
- BUG FIXED: vanta_hero.jpg had been overwritten with an orange/Solana image (that's why the VANTA hero and Music-roster thumb showed Solana). Replaced with the correct clean gold-hall VANTA group shot (no text). Roster thumb auto-fixed (points at vanta_hero.jpg).
- New individual member portraits set from founder's gold-hall solo shots (Aria Vale, Juno Knox, Nyla Starr, Elara Bloom), cropped to the person, name-text excluded. Theme unchanged (gold-on-black gothic luxury), just finalized with better photos.
- VANTA is now DONE. Do not touch. Next: MOONREALM finalize, then Solana finalize (per founder's one-act-at-a-time approach — the right call).

## DEPARTMENT HERO STANDARD (the house formula, founder-ratified)
The MOONREALM/artist hero formula is now the standard for EVERY department front page. Reusable .dept-hero component (in styles.css): full-bleed cinematic image, top+bottom vignette, floating serif title over the lower third, uppercase gold eyebrow, italic one-line tagline with a gold hairline. Set the image per page via inline --dept-img.
- BOOKS uses it now: books-hero.jpg = the five covers arranged as a fanned shelf in warm gold light with edge-lighting and vignette (built from the real cover files; regenerate if covers change, especially when Bury Me in Tucson's real cover exists).
- ROLL-OUT PENDING (apply .dept-hero to each, founder to approve image per department): HAWS, Vault 12, Audio Dramas, Plug & Play, The House, Inquiries. Each needs a hero image: either its own key art or the estate emblem as fallback.
- Books hero image is COMPOSITE-GENERATED, not a photo; when the founder supplies real product/lifestyle photography it can replace books-hero.jpg (CSS already points at it).

## Artist heroes elevated (press-kit -> film-poster)
- All three artist heroes now use CLEAN, TEXT-FREE cinematic key art (not press-kit sheets): vanta_hero.jpg (gothic cathedral group), moonrealm_hero.jpg (gold eclipse duo, bottom text cropped), solana_hero.jpg (golden-hour rust, baked logo cropped out). Music roster thumbnails updated to match.
- Hero treatment: 92vh, cinematic top+bottom vignette, poster-credit hairline under the subtitle, stronger title text-shadow. Each keeps its own accent + motion. Old *_anchor.jpg press sheets remain only for internal reference, not shown as backgrounds.
- If founder supplies even cleaner per-artist key art later, swap the *_hero.jpg files; CSS already points at them.

## Artist parity pass
All three artist pages now share the same section rhythm (hero, statement, world, members/song, credits) and each ends its credits with a "More from the Casa Brigante roster" link back to music.html. VANTA and MOONREALM layouts/colors/motion were NOT otherwise changed (they were founder-approved); only the universe cross-link was added for consistency with Solana.

## SOLANA REYES room built (3rd artist — completes the novel<->music bridge, the proof of concept)
- artist-solana-reyes.html: concrete/rust/paper aesthetic (property accent RUST #b8552e on concrete-gray/paper; gold stays institutional). Near-still motion (no drift, no float) = her signature: patience, confinement. solana.css holds styles.
- Sections: hero ("The voice prison couldn't silence."), Artist Statement ("Music became the one place they couldn't lock me out."), Her World, The Song ("ghost" + discography: ghost/Letters to Sergio/ADC Anthem/Five Life Sentences/Until Then), From the Novel (A Song She Wrote, links to book-a-song-she-wrote.html), Credits.
- SENSITIVE-CONTENT HANDLING (deliberate, per founder + safety): Solana's canon includes incarceration for the livestream killings and 5 life sentences. The public page leads with MUSIC and WRITING, uses the prison setting as atmosphere and mythology, and does NOT dramatize, detail, or glorify the violence. The full story lives in the novel; the page points there. Keep it this way.
- THE BRIDGE IS LIVE BOTH WAYS: Solana artist page -> A Song She Wrote novel page, and the novel is her canon source. This is the interconnected-IP proof the whole Creative Experience Standard was built to validate.
- All THREE artists now live in the Music roster, each a distinct world: VANTA (gold/cold/still), MOONREALM (purple/nocturnal/drift), Solana (rust/concrete/still-but-human).
- PENDING: Solana streaming links when "ghost" is live; confirm anchor/portrait image choices; her canon is heavy (Afro-Latina, Mesa AZ, brother Sergio OD) — never invent beyond the bible.

## MOONREALM room built (2nd artist, proves the multi-room system)
- artist-moon-realm.html = full nocturnal world. Anchor = gold eclipse masked-duo key art (moonrealm_anchor.jpg). Members: The Sovereign (Architect, producer/silent/precise) + The Oracle (Voice, performer/transmission/mask-changes). Statement "We don't follow the light. We create our own." World, Discography (Eclipse/Oblivion/Lunar Codes/Enter the Realm), Credits.
- ATMOSPHERE per Creative Experience Standard: gold stays institutional; MOONREALM's property accent = PURPLE (#6c5ce7 / lilac #8b7fd4) on deep violet-black. MOTION SIGNATURE = slow 22s ambient drift on the hero (vs VANTA's stillness). moonrealm.css holds room styles. This is the proof that two rooms feel completely different while sharing the house frame.
- Credits: Origin Tucson AZ, Label The Commencement Music, Management LA FINCA MANAGEMENT (note: MOONREALM is managed by La Finca, not Casa Brigante directly — per the story bible). The masked duo concept: The Sovereign + The Oracle are CHARACTERS; the humans have a parallel unmasked lifestyle brand. Never unmask them as "real names" on the public site.
- Music roster now has VANTA + MOONREALM live; Solana Reyes still "Arriving soon".
- PENDING: MOONREALM social/streaming URLs (@moonrealmsound known); Eclipse links when live; Solana anchor image to build her room.

## MUSIC ROOM built (VANTA first, per Creative Experience Standard)
- music.html = "The Artists of Casa Brigantè" roster: VANTA live (anchor image, links to artist-vanta.html); MOONREALM + Solana Reyes shown as "Arriving soon" placeholders (Identity before Inventory: no empty pages).
- artist-vanta.html = full world: cinematic hero (anchor = clean seated group landscape, canonical), Statement ("We don't follow the light. We create our own."), The World, The Members (all four: Aria Vale/The Voice, Juno Knox/The Architect, Nyla Starr/The Spark, Elara Bloom/The Dreamer), Music ("Eclipse" coming soon), Credits (Created by The Commencement Music / Produced by Moon Realm / Management Casa Brigante / Publishing Excelsa Cornua).
- NYLA STARR spelled with two R's per founder. Member copy smoothed from the press kit (removed stiff "LEADER · VOCALIST" stacking; role + one discipline line + prose bio instead).
- VANTA accent = gold institutional + black atmosphere + restrained motion (no drift), per the Standard. vanta.css holds room-specific styles.
- The Commencement Music appears ONLY in credits (infrastructure), never as a nav/brand. Consistent with the invisibility rule.
- PENDING from founder: real portrait for MOONREALM/Solana anchors before their pages build; exact social URLs (@vantaofficial / vanta.world known, per-platform links needed); "Eclipse" streaming links when live; confirm Elara portrait crop quality (cropped from press sheet, lower-res than the other three).

# ============================================================
# CASA BRIGANTÈ CREATIVE EXPERIENCE STANDARD v1.0
# The governing standard for every creative property the house
# presents: artists, novels, productions, and future disciplines.
# Ratified by the founder. Rules exist before rooms.
# ============================================================

## THE FOUNDING SENTENCE
Casa Brigantè presents WORLDS, not products. Products may be purchased; worlds are experienced.
This is the reason the book pages read as exhibits instead of storefronts, and it governs Music, Audio Dramas, and every division that follows.

## TWO IDENTITIES, ALWAYS SIMULTANEOUS
Every property balances a constant institutional identity with a variable property identity.

### 1. Institutional Identity (CONSTANT — never changes across any property)
Header · navigation · footer · typography · grid · spacing · editorial tone · GOLD institutional accents · estate watermark · CTA pattern · component behavior.
Visitors must always know they are inside Casa Brigantè.
GOLD RULE: gold is the institutional constant, the equivalent of Penguin orange / Criterion black / Ferrari red. Gold owns the institutional LAYER specifically (header, CB estate mark, dividers, buy/listen actions). It is never reassigned to a property. Lock it.

### 2. Property Identity (VARIABLE — each property owns these, never interchangeable)
- ONE defining visual ANCHOR (see Anchor Principle)
- ONE atmospheric accent color (secondary to gold; owns mood/texture only, never the institutional furniture)
- ONE motion language (see Motion Is Identity)
- ONE environmental texture
- ONE narrative voice
- ONE emotional identity

## MOTION IS IDENTITY
Motion is not decoration. Motion communicates character. Someone should recognize the property even if every page were grayscale.
- VANTA: deliberate, restrained transitions; minimal animation; precision and control.
- MOONREALM: slow ambient drift; light bloom; lunar atmosphere.
- Solana Reyes: almost imperceptible movement; film grain; dust; paper texture; long pauses.
All motion respects prefers-reduced-motion.

## THE ANCHOR PRINCIPLE
Every creative property must have ONE definitive image, chosen with book-cover-level care. It is the canonical visual reference for website hero, press kit, streaming platforms, social, marketing, and internal docs. Everything else may evolve; the anchor remains. It is the artist's equivalent of a book cover.

## IDENTITY BEFORE INVENTORY
A page never exists merely because content might arrive later. A property launches ONLY when it possesses: a complete narrative identity, a canonical visual anchor, a finished world, and meaningful content. Additional releases enrich the experience; they do not define it. Build fully, one property at a time. Never launch empty rooms.

## SOLANA FIRST (rationale)
Solana Reyes is the PROOF OF CONCEPT, not merely the most-documented artist. She demonstrates that Casa Brigantè builds interconnected intellectual property, not a media display: a visitor moves from A Song She Wrote (novel) to Solana Reyes (artist) to future recordings/performances/productions without leaving one narrative universe. If that experience works, the architecture is validated for every future original property. Build the Solana novel<->artist bridge in both directions.

## WHY THIS STANDARD EXISTS (the house method)
Rules before rooms, always: constitution before company, design system before components, component library before pages, governance before operations, brand standards before logos. The Music Room and every future division follow the same order.

## Naming ruling (founder-ratified)
- Navigation stays LITERAL for legibility: Books, Music, Audio Dramas, HAWS, Vault 12, Plug & Play. Evocative names are page HEADINGS, not nav labels (Books page opens "The Collection", etc.). Do not rename nav items to Library/Listening Room/The Stage.
- ONE exception: "About" is renamed "The House" everywhere (nav + page eyebrow), href stays about.html. It reinforces the Casa/house identity without losing clarity. This is the only evocative nav label.
- MUSIC ROOM plan (next build): label roster, not a streaming clone. Framing: "Casa Brigantè develops recording artists." Music index = artist cards (VANTA, MOONREALM, Solana Reyes) -> each opens a distinct artist page mirroring the book-detail structure (hero image, statement, the world, gallery, music/videos when live, upcoming). The Commencement Music entity stays invisible (About only), same rule as Excelsa. CRITICAL cross-link: Solana Reyes bridges novel <-> artist (A Song She Wrote <-> Solana music page <-> back to novel); build both directions. Each artist page must feel like its own world via a per-artist accent color from their brand board (VANTA gold-on-black, MOONREALM lunar purple, Solana concrete-gray/gold) while keeping the shared house frame. Build 2-3 artists FULLY rather than all thinly. Founder bringing key image + live-status per artist.

## Book pages: edition-truth + preview refinements (founder-ratified)
- IMPRINT RULING (founder's call, better than the earlier plan): keep the site in agreement with Amazon and the copyright page. Live books show "Published by TFG Publications" + "Rights administered by Excelsa Cornua Rights Group" (two truths). Bury Me in Tucson shows "Published by Excelsa Cornua Rights Group". When the four are reprinted under Excelsa with new ISBNs, swap the first line to Excelsa and update ISBN + Amazon links together. No historical mismatch.
- Preview section renamed "Read Chapter One" -> "Preview the Novel". Heading now: eyebrow "From the opening pages", then italic "Chapter One · <title>". Makes clear it is an excerpt, not the full chapter.
- Post-excerpt CTA added on the four live titles: "Continue <character>'s story." + Paperback/Kindle buttons (peak-emotion buy moment). Tucson gets a "arrives soon" note instead.

## Book depth added from VERIFIED source files (founder-supplied content package)
Each live book page now carries: two spoiler-free pull quotes (exact wording from the manuscripts), a real metadata block (reading time, pages, ISBN, first-published year, imprint), and a "Read Chapter One" preview (the short promotional sample from the content package, with a drop cap and a note that it is a preview only).
- Imprint per file: October's Change / When Love Was Enough / A Song She Wrote / Loyal 2 the Lie = TFG Publications (as printed in those books). Bury Me in Tucson = Excelsa Cornua Rights Group. NOTE: this conflicts with the earlier site-wide claim that all titles are "published under Excelsa Cornua." Books page "Built to Last" line says Excelsa manages rights/stewardship, which can remain true even if the printed imprint differs, but FOUNDER SHOULD CONFIRM how he wants imprint vs rights-holder presented.
- Bury Me in Tucson: NO ISBN and NO page count shown (manuscript had only placeholder ISBN 9 / 1 and a bogus 1-page DOCX count). Shows "On publication" for both. Never publish the placeholder ISBNs.
- Reading times shown as estimates (250 wpm), per the content package method.
- STILL NOT PROVIDED (do not invent): author's notes / Behind the Story, character rosters (Meet the Players), social proof / sales numbers. The Bury Me in Tucson dedication to India Simpson exists but is a DEDICATION; only use as "Behind the Book" if the founder explicitly approves.
- Rights note from the package: every excerpt is a short promotional sample under all-rights-reserved; founder controls the rights, so use is at his direction.

## Book detail enrichment (round 1, buildable items done)
DONE without new inputs: cover enlarged ~17% with a gentle 6s float (reduced-motion respected); gold glow on the primary purchase button; button sublabels (Paperback/Amazon, Kindle Edition/Amazon Kindle); hierarchical publisher line (Published by / Status); collectible metadata block (Collection, Volume I-V by publication order, Genre, First Edition, Setting); "The Casa Brigantè Collection" reading-order strip on every book page with the current title highlighted and Bury Me in Tucson marked Coming Soon.
NEEDS FOUNDER INPUT before building (do not invent any of these):
  - Author's Notes / "Behind the Story" text per book
  - Character roster ("Meet the Players") per book, names + one-line non-spoiler intros
  - 3-4 spoiler-free pull quotes per book, taken from the actual manuscripts
  - Real metadata: page count, publication date, ISBN, estimated reading time
  - "Read Chapter One" excerpt files
  - Any real social proof (copies sold, reviews) — never fabricate numbers
  - 3D paperback mockup renders if wanted (currently flat covers)
FLAG: parallax on the fixed watermark deferred; background-attachment:fixed already gives a parallax-like feel and true JS parallax risks the mobile-performance rule.

## ✅ LOCKED PAGES (founder sign-off, do not modify without a direct quote from the founder)
- HOMEPAGE: complete and locked.
- BOOKS WING: books.html + all five book detail pages, complete and locked. Compact horizontal catalog, deep detail pages, Paperback + Kindle buttons, related titles, "Built to Last" closing every page, centered estate watermark.
Any future edit to these pages requires the founder's explicit instruction. Only a genuine bug reopens them.
OPEN ROOMS (next work): Music, Audio Dramas, HAWS, Vault 12, Plug & Play, About, Inquiries.
STILL PENDING: founder to verify the four books' Paperback/Kindle links; Bury Me in Tucson cover (flagship blocker); custom domain DNS.

## Books = compact catalog + deep detail pages (v2.2)
- books.html: horizontal rows (96px cover, title, author + genre, one-line hook, "View Book" link), full-width dividers. Fast and elegant; no purchase buttons on the catalog itself.
- Each row opens book-<slug>.html: large cover, full synopsis, Paperback + Kindle Edition buttons, publication line, "More from the Collection" related grid. Bury Me in Tucson detail page shows "Coming Soon", no links.
- "Built to Last" closing editorial appears at the foot of the Books index AND at the end of every individual book page (whichever door a reader enters, they leave on the imprint's permanence note). Tightened ~35%: two short paragraphs, Excelsa reduced to one fine closing line, pulled near the last row.
- SITE WATERMARK: full feathered estate as a FIXED body::before pseudo-element, opacity .05, CENTERED (left 50%, translateX -50%) matching the homepage hero, hidden on mobile. Replaces the old cropped footer image (footer::after disabled).
- FOOTER cleaned: Correspondence and Plug & Play removed from footer nav (still in header where active).

## LINK AUDIT NEEDED (founder must verify)
Three overlapping link lists have been provided across sessions. Current wiring: Paperback buttons use B0FRLJ2KRD/B0FJFJC337/B0FGYDTPYT/B0FJ7JC5HQ; Kindle buttons use B0FRF69VDR/B0FHGJVSLS/B0FGX9TLYT/B0FJ6RBG7N. Founder must click each and confirm edition + title match, because these lists have conflicted between sessions.

## Books page = "The Collection" (v2.1, founder-ratified)
- The catalog reads as a library, not a store: cover + title + author + register line + actions, on a bordered editorial list.
- TWO EDITIONS PER TITLE, both wired: Paperback (primary button) and eBook/Kindle (ghost button). Paperback ASINs: Loyal B0FRLJ2KRD, Song B0FJFJC337, WLWE B0FGYDTPYT, October B0FJ7JC5HQ. Kindle ASINs retained from launch. Bury Me in Tucson shows "Coming Soon", NO link, until publication.
- Closing "Built to Last" editorial replaces the Excelsa logo block: text only, no button, no logo, no CTA. Reads like the last page of a book.
- SITEWIDE FIXES this round: Chronicle removed from all nav; social links removed from all headers/footers (keep visitors inside); Privacy + Terms in every footer. Footer nav locked: Books, Music, Audio Dramas, HAWS, Vault 12, Plug & Play, About, Inquiries, Privacy, Terms.

## Header mark color FINAL
Header estate icon retinted to the CENTER emblem's cream-gold duotone (shadow #12110f, mid #b79860, highlight #e0d6be), not the harder nav gold. It now reads the same cream-on-dark as the hero illustration. This matches; do not change it again.

## Hero 1.4
- Artwork raised 30px (top:45). Headline max trimmed to 4.6rem to buy that height while keeping the guardians' faces clear; the two trade against each other (see measured geometry below).
- Result: the headline crosses the estate, house and balcony, and the guardians sit in clear space directly beneath it.
- Dog highlight lift reduced from +28% to +12%: present, visible, no longer competing for attention. Founder's intent: "there, but not taking too much attention."
- Header mark recolored to sit at the same brightness and contrast as the rest of the site (charcoal to #c9a24b to #dcbd72, no ivory blowout).

## Hero supporting copy FINAL (founder-set)
"Casa Brigantè is where stories, sound, style, and entertainment come to life. Crafted with purpose. Created without compromise. Built to endure."
Locked. Do not alter. Covered by the founder's standing hero-only lexicon exception.

## Hero 1.3: the geometry, measured (read before ANY hero request)
Measured positions inside CB_Hero_Full_v2.png (1320x755):
  balcony 37-40% · mastiff face 38-50% · cream dog face 53-64% · dog bodies end 83% · art ends 100%
CONSEQUENCE: the guardians' faces begin at 38% of the artwork height. The headline bottom must always finish ABOVE that line. Therefore the art cannot be raised without reducing headline height, and the headline cannot be enlarged without lowering the art. They trade against each other. Any future request to "raise the image" must be answered by checking this math first.
- This revision: headline max size reduced 6.4rem to 5.2rem, artwork raised 35px to top:75px. Faces clear the type with ~13px of margin; paragraph still begins below the artwork.
- Founder's rule, absolute: THE DOGS' FACES ARE NEVER COVERED. Words may sit above or below them, never across them.

## HOMEPAGE v1.0 — SIGNED OFF
Final adjustment made: hero illustration raised 30px so the word "transcend" sits across the estate's second-floor balcony, both guardians fully visible beneath the headline. Scale, crop, opacity, dogs, logo, and feathering all UNCHANGED and now final.
NOTHING ON THE HOMEPAGE MOVES AGAIN. No repositioning, no opacity, no logo tweaks, no feathering, no dog adjustments. Only a genuine bug reopens this page, and any request to change it must quote the founder directly.
Remaining work, in priority order: Books, Music, Audio Dramas, HAWS, Vault 12, Plug & Play.

## Hero 1.2.1 (final spacing rule)
- Artwork raised 20px so the guardians sit directly beneath "Ours transcend time."
- STANDING RULE: the estate illustration must END before the supporting copy BEGINS. The artwork supports the headline only. It may never touch or sit behind the paragraph or the CTA. Paragraph margin-top is set per breakpoint to guarantee this clearance.
- LOGO IS FINISHED. The top-left lockup is correct and is not to be changed again.

## HERO: THREE-ZONE COMPOSITION (acceptance-tested, do not redesign)
Structural rule that ends all hero drift: the hero is THREE VERTICAL ZONES, not text layered over art.
  Zone 1 Headline (clear of all artwork except faint roof/upper estate)
  Zone 2 Guardians (protected clear area; NO typography may enter it)
  Zone 3 Supporting paragraph + CTA (below the dogs, no overlap)
- Asset: CB_Hero_Full_v2.png. The COMPLETE estate illustration, uncropped on all four sides, original 1320:755 aspect, background-size contain. Never crop it again.
- Only the outer border band is feathered; the interior, including both guardians, is never masked, faded, or darkened.
- Placement is achieved by (a) .hero-art-full top offset and (b) .lede margin-top, which pushes the copy below the dogs. Both are set per breakpoint.
- ACCEPTANCE TEST for any future change: if a letter touches either dog's face, it FAILS. If any part of the estate is cut off, it FAILS.
- Header, navigation, logo, headline, paragraph, and CTA were NOT touched in this revision.

## HERO: FINAL LOCK. DO NOT TOUCH AGAIN.
Root cause, finally addressed: the artwork was ~11% TOO TALL for the hero. That is why the roof and the guardians could never both land correctly. SCALE FIRST, POSITION SECOND. Never again respond to a hero note by moving the image.
- CB_Hero_Composition_v1.png rebuilt shorter (sky above the tower and flourish below the paws trimmed), aspect 977:604, then reduced ~9% in CSS.
- Anchored to the typography, top -25px: roof behind the top of the headline, doorway mid-block, guardians behind the closing line, nothing above the headline or below the paragraph.
- All four edges dissolved aggressively with a blurred alpha; no rectangular boundary exists.
- Opacity unchanged. Guardians selectively lifted so their faces read; the rest of the illustration untouched.
- Header mark enlarged to 140px and recolored to the true house palette (charcoal shadows, #c9a24b gold, ivory highlights).
- THE HOMEPAGE IS FINISHED. Every remaining hour belongs to Books, Music, Audio Dramas, HAWS, Vault 12, and Plug & Play. Only an actual bug reopens this page.

## Header 1.1.2
- Estate icon enlarged ~23% (96px to 118px). It reads as a publisher's mark now, not decoration. Wordmark size UNCHANGED.
- Spacing between icon and wordmark widened to 1.5rem.
- Whole logo group nudged up 3px (optical alignment; mathematically centered read as low to the eye).
- Header height grown to hold the larger mark without crowding.

## Hero composition 1.1.1 (no further composition changes)
- Illustration raised 25px, scaled down 5%.
- Side feathering deepened significantly (separable falloff, horizontal solid zone only 30% of half-width, plus an 18px gaussian on the alpha). Smoke, not rectangle.
- The GUARDIANS ONLY brightened a further 30% through a soft elliptical mask so their eyes and faces read; the rest of the illustration untouched.
- FOUNDER'S INSIGHT, now standing doctrine: the house creates the setting, the typography creates the philosophy, THE DOGS CREATE THE EMOTION. The dogs are the hero of the hero. Never let them wash out, never let them disappear, never redraw them as anything but the founder's real guardians.

## HERO COMPOSITION LOCK (the breakthrough)
The illustration is a LOGO being used as a BACKGROUND COMPOSITION. Those are two different jobs. Never drop the original logo in as a watermark again.
- Asset: CB_Hero_Composition_v1.png. Purpose-built hero crop (tighter framing, less empty border), brightened ~55% so the guardians' faces read, edges feathered to nothing. Brightness was raised INSTEAD of opacity.
- The art is anchored to the TYPOGRAPHY (.hero-art lives inside .hero-center), not to the browser window. It moves with the text at every screen size. Do not re-anchor it to the section.
- Scaled ~10% smaller than the old watermark. The typography is the focal point; the illustration is atmosphere.
- Intended composition: roof peak behind "creations", doorway behind "for the moment", guardians' heads behind "Ours transcend time", staircase terminating near the bottom of the paragraph.
- The ONLY two dials: .hero-art top (vertical alignment to the type) and width (scale). Text never moves.

## Homepage 1.0.3 (final art direction)
- Estate raised a further 80px (background-position center -125px). Text position UNCHANGED; the founder was explicit: raise the estate, never lower the text.
- Emblem enlarged 5% (872px) now that it sits higher and is no longer cropped by the hero box.
- Composition order, per the founder's diagram: House, then Dogs, then Headline, then Paragraph, then Button.
- Standing principle: the illustration supports the typography. It is atmosphere, not the focal point. The dogs must never compete with the headline.
- The ONLY dial for further tuning: .hero-watermark background-position Y value. Never move .hero-center.

## Homepage 1.0.2
- Estate raised 45px (background-position center -45px) so the tower sits behind the first headline line and the guardians settle near the last.
- Header estate icon 88px to 96px (+9%). Wordmark size unchanged; the icon now leads.
- Navigation item spacing widened to 1.15rem each side of the diamonds.
- Founder's standing note: the site runs three scales (huge, medium, tiny) and that rhythm is intentional. Do not fill empty space.

## Homepage 1.0.1 (founder-authorized unseal: "can we unseal to do that please" re: dogs' faces)
- Hero recomposed: emblem anchored center-top with both guardians' faces in clear space; headline set beneath them, overlapping only the estate steps and grounds. This is the permanent composition: faces above, philosophy below.
- Tuning dial if the founder wants adjustment: .hero-center margin-top clamp (moves text) and .hero-watermark background-size (scales art). Touch nothing else.
- RE-SEALED after this change.

## HOMEPAGE VERSION 1.0 — SEALED (final revision executed)
- Estate raised further (background-position center 10%); both guardians fully visible beneath the headline.
- Edge feather increased ~12%; the illustration melts completely into the charcoal. Opacity untouched.
- Navigation logo: the horizontal estate lockup as built (feathered estate icon + live wordmark). The wordmark stays live type for crispness; this IS the horizontal lockup rendered for the web.
- Logo moved 14px off the browser edge. Luxury breathes.
- Body line-height raised to 1.8 (1.85 in editorial passages).
- FOUNDER'S WORDS: everything else approved, no additional redesigns, Homepage Version 1.0 is LOCKED. Any future homepage request must quote the founder directly before a single pixel moves.

## v3.0.1 final touches
- Hero emblem raised (background-position center 16%, enlarged) so both guardians' faces clear the headline; the reclining dog is no longer hidden behind "transcend." If the founder asks for more/less, adjust ONLY the background-position percentage.
- Header icon recolored to the site's gold duotone (CB_Header_Icon_v2_gold.png): shadows to charcoal, light to --gold-soft #dcbd72, matching the palette exactly. Original warm-sepia version retained in assets.

## FINAL LOCK (COO decision, founder-ratified)
THE HOMEPAGE IS LOCKED. Another revision produces less value than a day on the inner pages. Do not touch the homepage without the founder's explicit direction.
- Header: founder's new horizontal lockup art. Icon = estate + guardians + arched CASA BRIGANTÈ (CB_Header_Icon_v2.png, feathered, ~88px) + live wordmark. No stacked version, no CB, no full crest, no tagline.
- Hero copy FINAL: "Casa Brigantè is where fiction, music, audio dramas, apparel, and original entertainment experiences are developed with intention. Crafted with purpose. Told without compromise. Built to endure." The Commencement removed from the hero (footer + About only). The dash exception is MOOT; that sentence no longer exists. Zero dashes sitewide again.
- Emblem: opacity unchanged, edge dissolve strengthened; no visible rectangle ever.
- Nav hover: gold underline, instant, elegant; no animation beyond a color ease.
- NAV AMENDMENT: VAULT 12 added after HAWS (Jordan customs, New Era fitteds, numbered pieces; vault-12.html; counter link). Nav otherwise locked.
- Every page opens the same way: title, one sentence, generous space, then content. This is the sitewide page-opening pattern.
- Footer: rich, with Privacy and Terms links. privacy.html and terms.html are plain-English placeholders written honestly to current site behavior; FLAG: attorney review before any commerce runs on-site.
- Books/Music use real covers and real artist branding, never placeholders.
- Standing creative rule: restraint, confidence, permanence, editorial sophistication over decoration. When in doubt, remove instead of add.

## Round 5.1: HOMEPAGE COMPLETE (founder's words: perfect)
- Header lockup FINAL: horizontal feathered estate-and-guardians emblem (CB_Header_Emblem_v1.png, ~78px tall) + "Casa Brigantè" wordmark. NO tagline. "The Commencement" appears ONLY in the footer and About; nowhere else on any page, header included.
- Hero emblem raised to 28% desktop / 18% mobile.
- THE HOMEPAGE IS LOCKED AND COMPLETE. No further homepage changes without the founder's explicit direction. All remaining work is the inner pages.

## Round 5: header/nav polish + DASH RULING (founder's own words)
- DASH RULING: the founder granted a dash in the hero support copy but softened it to "a regular dash instead of the comma." An en dash with spaces ("The Commencement – where") is in place. This is a SINGLE-LOCATION exception. Em dashes remain banned everywhere, and no other dashes may be introduced anywhere else without the founder's explicit words.
- Header lockup: Option 4 from the founder's design board: estate icon left + stacked wordmark + tagline "The Commencement Creative House" (lexicon amendment covers "Creative" in this lockup tagline only). Header height ~100px.
- Navigation: ALL CAPS, .1em letter-spacing, weight 500, tiny gold diamond separators, gold underline-fade hover. This supersedes the sentence-case nav rule in the Editorial Style Guide for navigation only.
- Hero ground is charcoal #0b0b0b; emblem at ~23% desktop, feathered, present but subordinate to type.
- CTA: gold with subtle hover glow, thin gold line, small diamond ornament beneath.
- Per the founder: homepage design is COMPLETE. The next work is building the pages behind it to the same standard.

## FINAL HOMEPAGE LOCK (Round 4, founder-ratified)
- FOUR-LEVEL LOGO SYSTEM (permanent): 1) Signature Illustration (estate + real dogs): homepage hero watermark, packaging, collector editions. 2) Simplified Estate Icon (CB_Estate_Icon_v1.png): navigation header + favicon. 3) Wordmark: business, legal, stationery, footer. 4) CB Monogram: utility only (wax seal, embroidery, tiny spaces). The CB is no longer the hero.
- Hero emblem uses the FEATHERED version (CB_Emblem_Feathered_v1.png): elliptical alpha dissolve, no visible rectangle, emerges from the charcoal like old ink. Opacity ~26% desktop / ~16% mobile.
- Hero CTA: "Enter Casa Brigantè" → scrolls to #featured (the Featured section is the first destination, per founder).
- Featured link: "Discover the Book". FORMAL LEXICON AMENDMENT: founder has approved "Explore," "Discover," "creations," "creative house," "Crafted," and "entertainment experiences" for hero/CTA use. The wider banned list still governs body copy sitewide.
- Hero headline, supporting copy, and navigation are LOCKED. Do not touch without founder approval.
- EM DASH STATUS: the advising document requested an em dash in the hero support copy ("The Commencement—where"). The absolute no-em-dash law predates and outranks an advisory doc; a comma is in place. Only the founder's own explicit words ("allow the em dash") may change this. If granted, it is a single-sentence exception, not a repeal.
- Footer: richer, includes social row (Instagram, YouTube, Facebook, TikTok, Spotify) currently href="#" data-pending="social"; NEEDS real URLs from founder before they are meaningful.
- Motion rule: everything fades; nothing bounces; nothing slides dramatically. Reveal translate reduced to 8px.
- FINAL CREATIVE RULE (add to every design decision): "If a design decision makes Casa Brigantè feel more like a modern startup, remove it. If it makes it feel more like a respected institution that has quietly existed for generations, keep it."
- THE BRIEF-TOPPING LINE: "We are no longer designing a homepage. We are designing the front entrance to Casa Brigantè. Every visual decision should reinforce the feeling that the visitor has arrived somewhere worth exploring, and worth returning to."

## Round 3 homepage lock (founder-ratified)
- Header: CB monogram (v2, gold) + text wordmark lockup, links home, never cropped, never the full emblem.
- Hero emblem watermark: ~21% opacity desktop, ~13% mobile, larger on wide screens, precisely centered behind hero copy. Never near 60%.
- Emblem system: full emblem ONLY on homepage hero and About; architectural fragment motif (CB_Emblem_Fragment_v1.png) on About/Inquiries page heroes and as a faint footer watermark. Consistency without repetition; the full estate image stays special.
- Hero CTA: "Explore the Books" (founder-chosen). Featured link: "Explore the Book". NOTE: "Explore" was previously in the avoid-list; founder direction overrides for CTAs. "Discover" remains banned; founder's own doc offered it but his locked recommendation was Explore.
- Featured section (Bury Me in Tucson) enlarged as the first major content after the hero: cover, title, author, description, link. Purchase link added when the title publishes.
- Hero copy and navigation are LOCKED as of this round. Do not alter without founder approval.

## Identity system (founder-ratified, Round 2)
Three levels: the Signature Emblem is the soul, the Wordmark is the voice, the CB Monogram is the signature.
- Signature Emblem (estate + the founder's two REAL guardian dogs, engraved gold on black): hero watermark at ~13% opacity, About page, packaging, collector editions. It is art, not UI. NEVER in the navigation bar. NEVER redrawn as mascot or cartoon; preserve the dogs' real markings (cream dog's facial markings and nose; larger mastiff's proportions and expression) in all future artwork.
- Wordmark: plain text "Casa Brigantè" in the header; gold wordmark image (CB_Wordmark_Gold_v2.png) in the footer.
- CB Monogram: utility only (favicon, avatars, spines, embroidery). It is now the favicon.
- CB_Logo_Stacked_v1.png (reads EST. MMXII, wrong year) is RETIRED from the site.
- Emblem artwork still to be refined by founder: remove CB medallion and slogan from the source art, halve the flourishes; site currently uses a crop excluding wordmark/slogan.

## Navigation lock (Round 2, supersedes Round 1)
Books · Music · Audio Dramas · HAWS · Plug & Play · About · Inquiries. No Home item (wordmark returns home). Chronicle removed from nav; lives in footer and homepage section.

## Hero copy (founder-set, Round 2)
"Some creations are made for the moment. Ours transcend time." + founder-written support paragraph. Founder explicitly approved "creations," "creative house," "Crafted," and "entertainment experiences" as hero-only exceptions to the banned lexicon; the ban stands everywhere else. The em dash in the founder's draft was replaced with a comma; the no-em-dash rule is NOT waived.

## Inquiries
inquiries.html: General, Business, Rights & Licensing, Media, Support, all mailto thecommencement@icloud.com. Founder may swap in a branded address later.

# CLAUDE.md · Casa Brigantè Website

This file governs all work on this repository. Claude Code reads it automatically. Follow it without being asked.

## What this is
The public website of Casa Brigantè, the public home of The Commencement, founded by Aries Brigantè. Under the umbrella: books (Excelsa Cornua Rights Group), music (The Commencement Music: VANTA, Moon Realm, Solana Reyes), audio drama (Ascendant Soundworks), and apparel (HAWS). More divisions exist and may be added. Static site: HTML, CSS, vanilla JS. No frameworks, no build step. Preview with Live Server.

## The voice (constitutional, from the Editorial Style Guide v1.0)
The brand is a collision: institutional restraint on the outside, raw street-noir catalog on the inside. The design stays quiet; only the words carry menace. Never write marketing.

Hard rules for ALL text in this repo (copy, alt text, meta tags, commit messages for user-facing strings):
- NO EM DASHES. Ever. Use a comma, a period, or an ellipsis. This is the founder's non-negotiable house rule across all his projects.
- Curly (typographic) quotes and apostrophes in all visible copy.
- Oxford comma always.
- Sentence case for headlines, subheads, nav, buttons, labels. Headlines end in a period.
- No exclamation points anywhere, including error messages.
- Dates as day month year: 12 March 2026. Founding year in Roman numerals: EST. MMXXVI.
- Titles of works in italics (October's Change, Bury Me in Tucson, Pimp Chronicles).

BANNED WORDS (never use in site copy, in any form): creative, creativity, creator, craftsmanship, innovative, immersive, world-building, ecosystem, community, platform, passion, meaningful, experience(s), elevate, transform, empower, visionary, journey, discover, unlock, inspire, authentic, storytelling, storyteller, hustle, grind, curated, bespoke, iconic, exclusive, limited time, don't miss. Also banned: any urgency or scarcity language, "Shop Now," "Learn More," "Subscribe," "Sign Up," "Join," "click here."

Approved button/link lexicon: Take a copy · Read on · Hear it · Listen in · See the catalog · The full catalog · Leave your address · Back to the entryway · Come in · Enter · Continue.

The house metaphor is seasoning, not the meal: it appears ONLY in the footer line ("The public home of The Commencement") and on the 404 page. Do not add more house-themed copy without the founder's sign-off.

## Design laws
- Tokens live at the top of styles.css. Never introduce new colors, fonts, or spacing values; use the variables.
- Fonts: Cormorant Garamond (display), EB Garamond (body prose), Inter (nav, eyebrows, buttons, forms only).
- Dark only: onyx background, ivory text, gold accents. No light mode.
- No new visual patterns on any page without updating this file first (Lockbook rule: refinement, not redesign).
- Photography: roughly 80% documentary, 20% campaign. Photography documents the work; it never advertises it.
- Motion: reveal-on-scroll only, respect prefers-reduced-motion, nothing bouncy.
- Accessibility is non-negotiable: skip link, aria labels, focus-visible states, alt text on every image.

## Phase 1 Direction Lock (founder-ratified, supersedes earlier decisions where noted)
- Navigation locked: Home, Books, Music, Audio Dramas, HAWS, Chronicle, About, Correspondence. Shop is REMOVED as a concept; all merchandise lives under HAWS. Plug & Play Streaming is a standalone page linked from the footer only.
- Homepage section order locked: Hero, Featured Release, Books, Music, Audio Dramas, HAWS, Chronicle, About, Newsletter, Footer.
- Hero: pure black, no photography, CB crest watermark at ~4% opacity. Eyebrow line removed from hero.
- Hero headline status: EXPLORATION, not final. Current: "Some work is made for the moment. Some is made forever." Founder is still refining; do not treat as locked.
- No dedicated founder page; the founder is represented in About and through the books. founder.html redirects to about.html.
- Renames: studio.html→audio-dramas.html, journal.html→chronicle.html (Chronicle is a WORKING TITLE), shop.html→haws.html. Old URLs are redirect stubs; keep them.
- Background entities (The Commencement, Excelsa Cornua, Ascendant Soundworks, Nino & Russia Brown Creative Studio, La Finca Management, TFG Publications, TaxxFree Enterprises) are presented only in About as supporting structure.
- SPELLING FLAG: founder's documents write "Ascendant Soundworks"; the logo artwork reads "ASCENDENT". Founder RULED: Ascendant with an A, everywhere. The full ASW logo image (which reads ASCENDENT) is benched; audio-dramas.html uses the text-free symbol crop (ASW_Symbol_v1.png) with correctly spelled live type until the founder regenerates the artwork.

## Discretion rule (important)
The homepage names the work, never the corporate structure. Operating entity names (Excelsa Cornua, The Commencement Music, Ascendant Soundworks) appear only on subpages and legal text, not on the homepage. Unreleased work is never advertised as "forthcoming" or "coming soon"; it simply appears when it is ready. The phrase "work not yet announced" in the About section is the only permitted gesture at future projects.

## Content rules
- The hero represents the institution. It NEVER features or sells a specific release.
- Featured section ("The newest title") rotates releases without redesign.
- The catalog section lists every published title, in publication order, permanently. Nothing is ever removed.
- Never invent plot details, character names, dates, or facts about the founder's books, music, or dramas. If a fact is needed and unknown, leave a clearly marked TODO and ask.
- New creative decisions (characters, backstory, brand claims) require the founder's explicit sign-off before writing.

## Amazon link mapping (UNVERIFIED, founder must confirm)
Links were provided in this order and wired to the catalog in publication order. If the founder reports a mismatch, swap accordingly:
- October's Change → B0FRF69VDR
- When Love Was Enough → B0FHGJVSLS
- A Song She Wrote → B0FGX9TLYT
- Loyal 2 the Lie → B0FJ6RBG7N

## Pending (ask the founder, do not guess)
- eBay counter is LIVE: https://www.ebay.com/usr/thecommencementllc (wired on shop.html).
- Founding year RULED by founder: MMXXVI (2026) is canon. The brand board artwork showing EST. MMXII is incorrect and needs regeneration before any print use.
- Official Amazon blurbs are SET on all four live book pages (founder-supplied, kept verbatim per his voice rule; author blurbs are the work, not institutional copy, so the banned-word list does not apply inside them). The novel A Song She Wrote does not reveal Solana's incarceration in its blurb; never mention it in book-page copy, only on her artist page where it is public mythology.
- All nine marks now extracted from brand boards with transparency and placed: CB (header/footer), HAWS (homepage apparel tile), ASW (studio.html), ECRG (books.html colophon), VANTA gothic + MOONREALM + Solana (artist pages). Two VANTA identities exist (Modern purple vs Gothic silver); Gothic is placed pending founder ruling. True SVG exports still wanted for print.
- Bury Me in Tucson is not yet live on KDP (blocked on cover). Its links activate at publication; do not label it forthcoming on the site.
- Casa Brigantè crest/wordmark integration (currently a CB monogram placeholder).
- Studio division image is a placeholder (moonrealm.jpg); replace with Pimp Chronicles cover art when ready.
- Music/Audio/Apparel/Journal subpages do not exist yet; homepage links are stubs (#).
- HAWS card uses a typographic tile; replace with Groundwork collection photography when it exists.

## Working style
The founder directs; Claude executes and flags options rather than deciding unilaterally on brand or creative matters. Words first, code second. Protect execution momentum: prefer shipping a small correct change over expanding scope.
- Size note row added to every piece's spec list.
- Healing Ain't Weak Shit merged into one site listing (007) with four colors and two Shop buttons (Forest ink store page, Cream ink store page). Pieces renumbered 001 to 011. Quick Store still holds two products; true single-product merge pending (Printful editor applies one design to all colors).
- New piece 010 Her Arrival Wasn't Silent, women's cropped hoodie, $74.99, placed after the sherpa; beanies renumbered 011 and 012. Store photos are ghost mockups only.
- Homepage hero lede (and meta description) now: Stories that outlast the moment. Clothing that carries meaning. Technology that simply works. One house, built to endure.
- A Pimp's Funeral copy replaced with Aries's new synopsis (logline: The world changed. He didn't. Pull line: Not every funeral requires a body. Kicker: A Brigantè Original Production).
- 010 hoodie repriced to $59.99 (profit about $18 to $20) in Printful and on site.
- All HAWS prices moved to .99 in Printful and on the site (bra from 47.99, leggings 49.99, baby tees from 38.99, snapback 41.99, Ambition hoodie from 64.99, Healing tees from 38.99). Larger sizes keep their step-ups, each ending in .99.
- Print review: 006 Ambition hoodie back and 008 varsity back reviewed and kept (limited-palette art that prints clean).
- Store titles renamed to HAWS line + garment (sherpa, varsity, both baby tees, sports bra, snapback, Ambition hoodie, both Healing tees). Leggings left as 'The Alchemy of Her Leggings | Her Ambition Wears Silk' because the site calls 002 'Hold Ambition Without Shame'; needs Aries to confirm the printed line.
- Model photos: Printful offers none usable for varsity or sherpa; beanie model shots hide the embroidered cuff, so not used.
- Open pricing flags: varsity profit about $43 to $47, sherpa about $55 to $59 (above the $15 to $22 target).
- Varsity repriced to $94.99 (profit about $18.50 to $22.44).
- 009 sherpa replaced by Aries's revamp: Hidden Archives Whisper Secrets Sherpa Jacket, $114.99 (profit about $18 to $22), store slug hidden-archives-whisper-secrets-sherpa-jacket. Old Her Authority Wears Silence sherpa hidden in the Quick Store (not deleted). A stray copy was also published to the API store 19156365 (not public).
- 002 leggings renamed on site to Her Ambition Wears Silk (matches the set and the store). Aries wants a leggings redesign so the acronym is spelled out.
- 006 white photos added (model front/back, flat front/back). 010 side photo replaced with a ghost back view.
- Beanie spec kept: Printful's own description for the blank is a fisherman-style wide rib, 100% acrylic.


## Dec 28, 2026: Plug & Play removed from the site (founder: "plug and play should be completely removed from the site")
- Deleted plug-and-play.html and assets/images/casa-plug-play-living-room.jpg. No live page linked it; links stripped from _archive/music pages; README line removed. Earlier log entries above about Plug & Play are historical only.
- Same day: HAWS featured row (015, 019, 014, 017), lead angles (014/015 back, 018 angled front), smoothed 005/006 back photos, homepage link from A Song She Wrote to HAWS 014. Printful 016 title em dash and wrong description still to fix (dashboard signed out).

## HAWS storefront, 29 Dec 2026
The HAWS page uses the existing Casa fonts, navigation and gold accents. Its lead diptych pairs the forest track jacket (022) with the joggers (023). The active catalog is 23 designs and 26 Printful destinations, with 012 absent. Keep the verified jogger URL even though its slug contains 022.
- Retain the rotating wordmark. Price cards link to the product articles by hash. Preserve the section and heading IDs for saved links, the unfiltered archive, and full detail markup for visitors without JavaScript.
- New items need a card, gallery, product details with a direct purchase link for each color listing, and matching filter IDs, count and ItemList entry. Use supplier gallery photos without automatic masking. Keep the front artwork and garment colors accurate. Check all images, related links, sizes, prices and checkout targets on release.
- Review visibility at 320 × 640 and 390 × 844. Support swipe, arrow controls and the readers.js zoom viewer. Keep the US delivery and Printful handoff visible. Preserve the privacy page commitment to no analytics.


## Dec 29, 2026 (night): pricing, titles and numbering fixes (founder approved)
- 024 Heavy Are Weary Saints: Printful retail $64.99 -> $36.99 all sizes (cost $15.60 to $21.60, profit $15.39 to $21.39). Site card, product block and cross-link updated.
- 002 leggings: XL $42.12 -> $42.99 so every size is $42.99. Site range and price note updated. Store title em dash removed: HAWS 002 | Her Ambition Was Survival | Leggings. Note: profit at $42.99 is only $12.87 (Printful $30.12), below the $15 to $22 target; founder to decide on $47.99 or $49.99.
- 016 store: title now HAWS 016 | Hate Affection Worship Suffering | The Statement; description corrected to the actual HATE / AFFECTION / WORSHIP / SUFFERING front.
- Numbering: the tracksuit keeps 022 (track jacket) and 023 (joggers). The oxblood sweater Hunger Answers Without Sound is renumbered 025 in Printful (still hidden, not on site). The overcoat History Always Wears Scars takes 026 if it is ever built. The developer handoff's 022/023 numbers are superseded.
- 014 model photo checked: accurate. The real tee has a small chest wordmark on the front and the portrait on the back.

## Dec 29, 2026 (late): HAWS 026 and 027 added (founder approved, emblem kept as designed)
- 026 Her Aura Was Sacred, fitted long sleeve crop top (Printful all-over print recycled crop top 631, black ground), $52.99, 2XS to 2XL (profit $18.79 to $21.42). Store: haws-026-her-aura-was-sacred-fitted-crop-top.
- 027 Her Allegiance Was Sworn, cropped hoodie (Bella + Canvas 7502, black, DTG front plus left sleeve), $59.99, S to 2XL (profit $18.23 to $20.23). Store: haws-027-her-allegiance-was-sworn-cropped-hoodie.
- Art: bone (#D8C6A2) emblem, serif H (Cinzel) inside a five-point star and circle with XII, HAWS stacked down the left sleeve. Founder chose to keep the star emblem after a trademark-similarity flag (Houston Astros).
- On-model sheet assets/images/haws-emblem-looks.svg built from the founder's concept board (shot0 crop top, shot1 hoodie). Filters, count (25 pieces) and ItemList updated. The overcoat moves to 028 if built.
- A stray copy of 027 was pushed to the API store 19156365 by mistake (not public); delete it there when convenient.

## Dec 29, 2026 (night): HAWS 028 Heirs Ascend Without Surrender, the XII bomber (founder gave full creative control)
- Printful all-over print unisex bomber (390), $69.99, XS to 3XL (profit $16.05 to $20.05). Store: haws-028-heirs-ascend-without-surrender-bomber-jacket.
- Design: black body, olive side panels, oxblood printed collar, twin gold stripes down both sleeves (two, not three, to tie to the XII tracksuit and avoid the Adidas three-stripe mark), gold compass H emblem with XII on chest and large on back, small compass star at left cuff, HAWS XII inside label. Printed, not embroidered; silver YKK zipper is fixed on this blank.
- Site lead image uses the Printful product image in a supplier-model frame (no AI model shot, since the founder's board shows three stripes and a chest pocket the real jacket does not have). Count 26 pieces. Overcoat moves to 029 if built.
- Only Black / Olive built. Black / Oxblood and Black / Bone from the board are possible later as separate listings.

## Dec 29, 2026 (late night): HAWS 029 Hold Authority With Silence, crewneck (founder approved)
- First crewneck on the site and first use of the horned H mark. Comfort Colors 1566 heavyweight garment-dyed crew in Pepper (no black offered on this blank), DTG front plus left sleeve. $56.99, S to 3XL (profit $16.45 to $20.45). Runs small; size note says size up. Store: haws-029-hold-authority-with-silence-crewneck.
- Art: large tonal horned H (#22201E) with gold HAWS (Cinzel) across it, gold XII on the left sleeve. Lead image is Printful's own model mockup in a supplier-model frame. Count 27 pieces. Overcoat moves to 030 if built.

## Dec 30, 2026: homepage featured book is now October's Change (founder request), replacing A Song She Wrote. Wear-the-story link now points to HAWS 010 Her Arrival Wasn't Silent.

## Dec 30, 2026: HAWS 031 to 033, three type-and-geometry tees (founder approved: "whatever is doable by you")
- All on Comfort Colors 1717 garment-dyed heavyweight tee, front + back DTG, $42.99, S to 4XL (profit $15.44 to $21.44).
- 031 Hours Align, Worlds Shift (The Phases), Black: HAWS over a column of moon phases, XII; back stacked line on a rule.
- 032 Horizons Are Without Shores (The Eternity), Black: bone compass star (from the 028 bomber) with HAWS through it on a gold line; back stacked line on a gold rule.
- 033 Hunt, Acquire, Win, Sustain (The Eclipse), Mustard: black half moon with craters and crosshair rule over HAWS / XII; back stacked line.
- Site lead images are Printful product images (supplier-model frame). Filters: New arrivals, Tees. Count 31 pieces. Overcoat moves to 034 if built.
- Illustrated tees from the same boards (statue, angel, serpent, skull, rose, storm, eyes, crown, vision) need the designer.

## Dec 30, 2026: HAWS 029 campaign image sleeve fix
- assets/images/haws-night-29.svg: the AI campaign image read "XI" on the sleeve. Erased (inpaint) and redrawn as XII in gold Cinzel Bold, sized to sit fully on the sleeve. Matches the real product (XII on left sleeve). Chest H left as is: the real print is a dark tonal charcoal, close to the mockup.
- 036 campaign re-shoot pending: the image-generation wallet (Composio instant/BFL) is empty. Current 036 lead is a Printful model composited on the backdrop.

## Dec 30, 2026: HAWS 036 held off the site (founder request) pending new campaign image
- Removed the 036 tile and article from haws.html, removed 36 from every filter, count 33 to 32 pieces, 036 removed from the ItemList.
- haws-036.html kept but marked noindex and no longer linked. The Printful listing is untouched.
- Exact removed HTML and restore steps: _hold/haws-036-blocks.html. The 036-specific CSS in haws.html was left in place (harmless).

## Dec 30, 2026: Casa synced to the developer's Printful redesigns (008, 009, 011, 015, 029, 031)
- New campaign photos from the founder: assets/images/haws{029,031,011,009,015}-campaign.webp (800px, sourced via the Printful file library). Used for tiles, lead images and every Explore next link that points at these pieces.
- Product views now use the new Printful mockup IDs; old IDs replaced across haws.html and the standalone pages (og:image, JSON-LD).
- 031: text on the front, moon phases on the back. 029: ram in an oxblood sun under HAWS, XII left sleeve. 015: image on the front, small HAWS under the back collar, title down the right sleeve. 009: H mark with oxblood diagonal and star at the chest, IX and XII at the cuffs, clean back. 011: HAWS in Old Gold on the cuff only (no back embroidery in Printful). 008: XII printed on the left sleeve, clean right sleeve, crest and line on the back.
- 008 has no new campaign photo yet, so its lead image is the Printful front mockup (the old campaign shot showed HAWS down a sleeve, which is gone).
- Old campaign files (haws-night-29.svg, haws-night-31.svg) are no longer referenced by these pieces.

## Dec 30, 2026: HAWS name audit renames (founder approved)
- 009 Hidden Archives Whisper Secrets -> Held Against Winter Storms
- 011 Heaven Above, Wolves Surround -> Honor Above What’s Sacred
- 020 Hustle Always With Substance -> Have Authenticity Without Shame (both White and Black listings)
- 021 Hidden Art, Worn Symbolism -> Home Always Within Sight
- 022 / 023 Hustle Always With Substance -> Hours Are Worth Sacrifice (matching set; the Wear them together bundle uses it too)
- Renamed in the Printful Quick Store titles and across haws.html, the standalone pages and index.html. Printful kept the old URL slugs, so all Shop links still work. Element ids and anchors were left as they were.
- Rule from the founder: names printed on the garment stay; unprinted names can change to fit the author voice. 034 rename on hold pending the founder's decision.

- Dec 30, 2026: 034 Hidden Aesthetics Welcome Subversion -> Hoes Are Walking Stereotypes (founder's call), both Printful listings and the site.

## Dec 31, 2026: HAWS 040 / 041 Her Ambition Wore Steel, matching set (founder gave full creative control)
- Built from the founder's royal-blue board, redone in the house palette: oxblood, black, bone.
- 040 crop top: Printful AOP Recycled Long Sleeve Crop Top (631). Oxblood raglan body, black curved lower panel edged with a printed bone line, H over XII at the chest, HAWS up the right sleeve, black sleeves and bands. $52.99, 2XS to 3XL, profit $16.79 to $21.42.
- 041 flare leggings: Printful AOP Recycled Flare Leggings (737). Black, oxblood panels down the outer left leg (hip to knee, knee to flare) edged in bone, HAWS at the front hip, XII on the back waistband, pocket printed black. $49.99, 2XS to 3XL, profit $15.87 to $19.87.
- Print files are named HAWS_040_* and HAWS_041_* in the Printful file library (pattern-piece accurate, from Printful's templates).
- Site: tiles, articles, haws-040.html and haws-041.html, filters (Shop all, New arrivals, Women, Activewear, archive), Wear them together bundle ($102.98 together), count 34 pieces, ItemList.
- No campaign photo yet: leads use the Printful product image. A model shot in the concrete setting would lift both tiles.

## Dec 31, 2026: Affirmations memberships (founder: "You are taking over the technical development and launch")
- Series title: I’m Glad That You’re Here. (keep the period). Tiers and prices from the founder: Daily $9.99, Personal $49.99, Signature $149.99, billed monthly.
- New pattern, approved by that brief: .tiers / .tier cards in membership.css (house tokens only), used on affirmations.html.
- My Library holds the members’ listening room (membership.js, listen.js) and the Recording desk, which shows only for the owner account. Recordings open at 6:00 Eastern on their date. Never commit subscriber recordings to this public repo.
- Access is enforced in Supabase (row level security on casa_releases and the private casa-media bucket). Stripe invoices open it through the casa-membership function. Never gate with page code alone.
- Each tier’s button goes straight to its own Stripe payment link. To close a tier, switch its link off in Stripe and remove the button here.
- Limits (founder approved, 31 Dec 2026): 5 Personal and 3 Signature members, Personal: everything in Daily, plus one 5-minute phone call, two voice recordings, and two written messages a week. Signature: the same, with a 30-minute call in place of the 5-minute one and 10 minutes over video. Founder wants plain, unsalesy wording: “voice notes,” “on the phone,” “face to face,” not product names. No daily texts (founder: it defeats the purpose of the site). Aries texts the written notes himself; voice notes go through the Recording desk, private to one member. Caps live in Stripe, not in page copy.
- Live 31 Dec 2026, by founder direction. All three checkouts are on. Stripe sends every event to casa-membership, which passes book sales on to casa-edition-payment. Proved with real $0 memberships in all three tiers (opened and ended correctly) and one resent book order; no paid card purchase was tested.

## Dec 31, 2026: audit fixes (founder: "can you fix")
- Homepage: HAWS line now says Hours Are Worth Sacrifice (the track jacket’s current name). The affirmations section mentions memberships and links to them.
- Large brand images and book covers now load as .webp on the pages and in styles.css. The original .png and .jpg files stay for share previews, the EPUB builder, and listen.js. New large images should be .webp too. The homepage went from about 6 MB to 1.7 MB.
- Both old Plug & Play Stripe payment links are switched off.
- Open: www.thecasabrigante.com needs a CNAME record (www to thecommencement.github.io, DNS only) added in Cloudflare by the founder.
- Vault 12 removed again (founder: “vault 12 can go”). vault-12.html redirects to the homepage; the catalog files are deleted and remain in git history.
