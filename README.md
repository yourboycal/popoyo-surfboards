# Popoyo Surfboards — website

A single-page website. Plain HTML and CSS, no build step, no dependencies.
Open `index.html` in a browser and it works.

```
index.html      all the content and text
styles.css      all the design — colours are at the top
script.js       the footer year
images/         logo, hero photo, and placeholders for the rest
```

---

## 1. Brand assets — already done

| File | What it is |
|---|---|
| `images/logo.png` | The real logo, transparent background, trimmed and web-optimised (66KB, was 541KB). Used in the footer. |
| `images/hero-house.jpg` | The house shot, used full-bleed in the hero. |
| `images/social-share.jpg` | 1200×630 crop of the house — the preview when the link is shared on WhatsApp. |
| `images/favicon.svg` | Simplified house mark in the brand colours. |
| `images/photo-garage.png` | The ding repair hut mural (treated). |
| `images/photo-people.png` | Surfers with the rental boards (treated). |
| `images/step-1.jpg` | Directions 1 — satellite map. |
| `images/step-2.jpg` | Directions 2 — the house from the beach. |
| `images/step-3.jpg` | Directions 3 — the ding repair hut. |
| `images/anthony.jpg` | Anthony, in the About section. |

The two feature photos are cropped to a matching 16:9 and sit side by side with
a gap. The three direction photos are cropped to a matching 3:2 so the row reads
evenly; the map crop deliberately keeps the "© Google" attribution in frame, and
the hut crop is biased left so the painted sign stays visible.

**The hero masthead** — the giant edge-to-edge `POPOYO` — is *live text*, not an
image. It's set in Fredoka, stretched to the exact page width, and filled cyan
with a dark outline to mirror the logo's wordmark. It stays crisp at any screen
size and costs nothing to load. That's the Chisel reference.

If you'd rather the real logo replace it, swap the `<svg class="masthead">` block
in `index.html` for
`<img class="masthead" src="images/logo.png" alt="Popoyo Surfboards">`.

⚠️ **The house photo is 1448px wide**, which is fine on a laptop but will look
slightly soft on a large desktop monitor. If you can re-export it at ~2400px
wide, drop it in over `images/hero-house.jpg` and it'll sharpen up.

---

## 2. Photos still to take

None — every image on the site is now a real photo. No placeholders left.

**To swap a photo in:**

1. Save it into `images/` with the exact name above.
2. In `index.html`, find the line with the old `.svg` filename.
3. Change `.svg` to `.jpg`. Done.

```html
<img src="images/boards-rack.svg" alt="...">   →   <img src="images/boards-rack.jpg" alt="...">
```

**Shrink photos first.** A phone photo is ~5MB, painful on Nicaraguan wifi.
Drop them on https://squoosh.app and export at ~2000px wide — about 300KB, and
they look identical.

---

## 3. To confirm with Anthony

- [ ] **Step 3's caption vs its photo.** The caption is your wording — "the
      white house & blue house are on your left" — but the photo is the ding
      repair hut. Both are right, they just don't quite describe each other.
      Worth a tweak either way.
- [ ] **$12/day and $150** — confirm both. His old site said C$500 for 24 hours
      (about $13.50), so $12 may be the multi-day rate rather than the day-one rate.
- [ ] **Ding repair** — currently says "Ask us". Add a starting price if he has one.
- [ ] **Is +505 8796 6391 definitely WhatsApp?** Every button points at it.

✅ **The map pin is now correct** — `11.4603618, -86.1105813`, resolved from the
Google listing. The old placeholder was about 2km off, in the estuary.

✅ **The three reviews are real**, quoted verbatim from the Google listing.
Don't reword them — they're other people's writing, quirks and all.

**On opening hours:** the site now just says "Open daily" rather than
6am–6pm. The specific hours were also removed from the structured data, so
Google takes them from Anthony's Business Profile instead of from the site.
If the 6–6 is firm and you want it back, say so.

---

## 4. Putting it online

1. Go to https://app.netlify.com/drop
2. Drag the `popoyo-surfboards` folder onto the page.
3. Live in ~10 seconds on a free address. Show Anthony this before touching the
   real domain.
4. When he's happy, add `popoyosurfboards.com` as a custom domain in Netlify —
   it tells you which DNS records to change.
5. Then he can cancel Wix.

Cloudflare Pages works the same way, also free.

---

## 5. Worth doing after launch

**Google Business Profile.** For anyone searching "surfboard rental Popoyo" this
matters more than the website does. Free, 15 minutes on his phone at
https://business.google.com. Add the photos, hours and the WhatsApp number.
Probably the highest-value thing you can do for him.

A Spanish version is worth adding once the English copy is locked.

---

## 6. Editing

All text is in `index.html` as plain readable sentences. Change it, save,
refresh. Colours are the first block of `styles.css` — change one value and it
updates everywhere:

```css
--cyan:      #0AD2E2;   /* the POPOYO wordmark */
--pink:      #CF78BC;   /* the sun */
--pink-deep: #AF619E;   /* the SURFBOARDS pill */
--navy:      #013543;   /* the outline on every shape */
--cream:     #FAF7E8;   /* the pill lettering */
```

These were sampled pixel-for-pixel out of `logo.png`, so the site and the logo
are using literally the same colours.

The headings use **Fredoka**, loaded from Google Fonts. It's the closest free
match to the logo's chunky rounded lettering. If the logo uses a specific font
you own, swap the `--display` value in `styles.css`.

To preview locally:

```bash
python3 -m http.server 4180
```

Then open http://localhost:4180
