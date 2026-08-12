# Popoyo Surfboards — website

A single-page website. Plain HTML and CSS, no build step, no dependencies.
Open `index.html` in a browser and it works.

```
index.html      all the content and text
styles.css      all the design — colours are at the top
script.js       sticky header, footer year
images/         photos (currently placeholders)
```

---

## 1. The photo shot list

Every placeholder tells you what to shoot. Phone camera is fine. Golden hour
(the hour before sunset) makes everything look expensive.

**About the logo.** The hero masthead — the giant edge-to-edge `POPOYO` — is
*live text*, not an image. It's set in Fredoka and stretched to the exact page
width, which is why it stays crisp at any screen size and costs nothing to load.
That follows the Chisel reference.

The illustrated badge logo lives in the footer. There's a rough stand-in at
`images/logo.svg` — export the real one as a **PNG with a transparent
background** (about 600px wide), save it as `images/logo.png`, and change the
`images/logo.svg` reference in `index.html` to `images/logo.png`.

If you'd rather the real logo replace the big type masthead, that's a swap in
`index.html`: delete the `<svg class="masthead">` block and put
`<img class="masthead" src="images/logo.png" alt="Popoyo Surfboards">` in its
place. It'll span the full width the same way.

| File to create | The shot |
|---|---|
| `hero-house.jpg` | **Most important.** The house shot you already have. Landscape. |
| `boards-rack.jpg` | The rack of boards straight on. Show the range. |
| `repair-bench.jpg` | The repair bench — resin, tools, a board mid-repair. Messy looks real. |
| `anthony.jpg` | Portrait of Anthony. Board or ocean behind him. |
| `step-1.jpg` | Finca Bar & Restaurant from the road. |
| `step-2.jpg` | Looking up at the cliff from the sand, from where a person would stand. |
| `step-3.jpg` | The white house with the boards out front. |
| `social-share.jpg` | Optional. The hero shot at 1200×630px — the preview when the link is shared on WhatsApp. |

**To swap a photo in:**

1. Save it into `images/` with the exact name above.
2. In `index.html`, find the line with the old `.svg` filename.
3. Change `.svg` to `.jpg`. Done.

```html
<img src="images/hero-house.svg" alt="...">   →   <img src="images/hero-house.jpg" alt="...">
```

**Shrink photos first.** A phone photo is ~5MB, painful on Nicaraguan wifi.
Drop them on https://squoosh.app and export at ~2000px wide — about 300KB, and
they look identical.

---

## 2. To confirm with Anthony

Search `index.html` for `TODO`.

- [ ] **The map pin is wrong** — it currently sits in the estuary, not on the
      beach. Stand at the house, long-press in Google Maps, copy the
      coordinates, and replace `11.4746,-86.1245` (3 places in `index.html`).
- [ ] **$12/day and $150** — confirm both. His old site said C$500 for 24 hours
      (about $13.50), so $12 may be the multi-day rate rather than the day-one rate.
- [ ] **Ding repair** — currently says "Ask us". Add a starting price if he has one.
- [ ] **Is +505 8796 6391 definitely WhatsApp?** Every button points at it.

---

## 3. Putting it online

1. Go to https://app.netlify.com/drop
2. Drag the `popoyo-surfboards` folder onto the page.
3. Live in ~10 seconds on a free address. Show Anthony this before touching the
   real domain.
4. When he's happy, add `popoyosurfboards.com` as a custom domain in Netlify —
   it tells you which DNS records to change.
5. Then he can cancel Wix.

Cloudflare Pages works the same way, also free.

---

## 4. Worth doing after launch

**Google Business Profile.** For anyone searching "surfboard rental Popoyo" this
matters more than the website does. Free, 15 minutes on his phone at
https://business.google.com. Add the photos, hours and the WhatsApp number.
Probably the highest-value thing you can do for him.

A Spanish version is worth adding once the English copy is locked.

---

## 5. Editing

All text is in `index.html` as plain readable sentences. Change it, save,
refresh. Colours are the first block of `styles.css` — change one value and it
updates everywhere:

```css
--cyan: #29CFE3;   /* pulled from the logo */
--pink: #ED72C1;
--navy: #10202F;   /* the outline colour on everything */
--cream: #FFF8F0;
```

If the real logo's cyan and pink don't exactly match those hex codes, sample
them off the logo file and paste them in here — everything on the page will
fall into line.

The headings use **Fredoka**, loaded from Google Fonts. It's the closest free
match to the logo's chunky rounded lettering. If the logo uses a specific font
you own, swap the `--display` value in `styles.css`.

To preview locally:

```bash
python3 -m http.server 4180
```

Then open http://localhost:4180
