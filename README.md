# Popoyo Surfboard Rentals & Ding Repair — website

A single-page website. Plain HTML and CSS, no build step, no dependencies, no
framework. You can open `index.html` in a browser and it just works.

```
index.html      all the content and text
styles.css      all the design — colours are at the very top
script.js       sticky header, mobile menu, footer year
images/         photos (currently placeholders)
```

---

## 1. The photo shot list

Every placeholder image tells you what to shoot. Take these on your phone,
landscape, in decent light. Golden hour (an hour before sunset) makes everything
look expensive.

| File to create | The shot |
|---|---|
| `hero-house.jpg` | **Most important.** The white house on the cliff, wide, from the beach. Late afternoon. This is the first thing anyone sees. |
| `boards-rack.jpg` | The rack of boards straight on. Show the range — softtops next to shortboards. |
| `wetsuits.jpg` | Rash guards / wetsuits hanging up. Natural light. |
| `anthony-advice.jpg` | Anthony looking out at the break, pointing. Candid beats posed. |
| `repair-bench.jpg` | The repair bench — resin, tools, a board mid-repair. Messy is good, it looks real. |
| `anthony.jpg` | Portrait of Anthony. Board or ocean behind him. |
| `step-1.jpg` | Finca Bar & Restaurant from the road — the landmark people start from. |
| `step-2.jpg` | Looking up at the cliff from the sand, shot from where a person would stand. |
| `step-3.jpg` | The white house + the board rental sign, close enough to be unmistakable. |
| `social-share.jpg` | Optional. The hero shot again, 1200×630px. Shows as the preview when the link is shared on WhatsApp. |

**To swap a photo in:**

1. Save your photo into the `images/` folder with the exact name from the table.
2. Open `index.html`, find the matching line (search for the old `.svg` filename).
3. Change `.svg` to `.jpg`. That's the whole job.

For example, change this:

```html
<img src="images/hero-house.svg" alt="...">
```

to this:

```html
<img src="images/hero-house.jpg" alt="...">
```

**Shrink the photos before uploading them.** A phone photo is ~5MB, which is
painful on Nicaraguan wifi. Drop them on https://squoosh.app and export at about
2000px wide — they'll come out around 300KB and look identical.

---

## 2. Things to confirm with Anthony

Search `index.html` for `TODO` to find these in the code.

- [ ] **The exact map pin.** The coordinates in the map are approximate. Stand at
      the house, open Google Maps on your phone, long-press to drop a pin, and
      copy the numbers. Replace `11.4746,-86.1245` everywhere it appears
      (3 places in `index.html`, plus the `geo` block at the bottom).
- [ ] **His Facebook URL** — the "Anthony on Facebook" link is a placeholder.
- [ ] **Wetsuit and rash guard prices** — the card currently says "ask us".
- [ ] **Ding repair prices** — deliberately left out. If he has a starting price,
      it'd be worth adding.
- [ ] **The multi-day discount.** His old site said C$500 for 24 hours, "reduced
      by $1 for each additional day" — mixing córdobas and dollars. Worth making
      that consistent.
- [ ] **Is +505 8796 6391 definitely the WhatsApp number?** Every button on the
      site points at it.

---

## 3. Putting it online

The domain `popoyosurfboards.com` currently points at Wix. Two options:

### Option A — free hosting, cancel Wix (recommended)

1. Go to https://app.netlify.com/drop
2. Drag the whole `popoyo-surfboards` folder onto the page.
3. It's live in about 10 seconds on a free `.netlify.app` address. Show Anthony
   this before touching the real domain.
4. When he's happy: in Netlify, add `popoyosurfboards.com` as a custom domain,
   and it tells you exactly which DNS records to change at his registrar.
5. Once the domain has moved, he can cancel the Wix subscription.

Cloudflare Pages works the same way and is also free.

### Option B — keep Wix

If he wants to keep editing it himself, the content and structure here can be
rebuilt inside his existing Wix editor. Slower, and it'll never look quite this
clean, but nothing has to change on the hosting side.

---

## 4. Worth doing after launch

- **Google Business Profile.** For someone searching "surfboard rental Popoyo"
  this matters *more than the website does*. Free, takes 15 minutes on his phone
  at https://business.google.com. Add the photos from the shot list, hours, and
  the WhatsApp number. This is probably the single highest-value thing you can
  do for him.
- **A Spanish version.** The site is English-only right now. The structure makes
  it easy to add later — worth doing once the English copy is locked.

---

## 5. Editing the text

Everything is in `index.html` as plain readable text. Find the sentence you want
to change, change it, save, refresh the browser. Nothing to compile.

To change the colours, open `styles.css` — the first block is a list of every
colour used on the site, with names like `--sunset` and `--ocean`. Change one
value and it updates everywhere.

To preview locally, run this in the project folder:

```bash
python3 -m http.server 4180
```

Then open http://localhost:4180
