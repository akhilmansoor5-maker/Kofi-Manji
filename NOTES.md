# Kofi Manji — what the site still needs from you

The site now follows the Origin Theory document in `gallery/` and the stacked wordmark
(the bean in the O). The earlier “medium roast, 250 g, chocolate and nut” story came from
the old packaging and has been taken off the site, because the new document describes a
different product: one lot from Kudubgram, sold green or roasted, with roasting done by a
partner.

## 1. Contact details and stand-ins — blocking

The earlier stand-ins have been switched off. The site no longer shows the made-up phone
number, email, roaster (Ember House), cup notes or "medium roast". Until the real details
arrive, every Order and WhatsApp button opens the contact page, and the enquiry form shows
the visitor their composed message with a copy button.

Fill these in `src/lib/content.ts` and the site picks them up everywhere:

```ts
export const contact = {
  email: null,     // e.g. "hello@yourdomain" — enquiry forms then open the visitor's mail app
  phone: null,     // "+91 ..."
  whatsapp: null,  // "+91 ..." — every Order button then opens WhatsApp with a prefilled message
  ...
};

export const roaster = null;   // { name: "...", place: "..." } once the partner agrees to be named
```

Each coffee in the same file also has `cup: null`. Add a cup note only after a real cupping.

Still stand-ins and still shown: the prices (₹820 per kg green, ₹540 per 250 g roasted)
and the pack sizes (30 kg sack, 250 g bag). Change them in `coffees` when they are set.

Also needed: a street or postal address, if you want one published.

## 1b. Photographs

Every photo in `public/images` is served as WebP (`name.webp` and `name-w640.webp`),
made from the JPEG. When you add or replace a photo, make both files; the commands are at the
top of `src/lib/image-loader.ts`.

## 2. The coffee

On the site now, from the Origin Theory document:

- One lot: Kudubgram, Nandpur, Koraput, about 1,400 m, shade-grown under silver oak, jackfruit, mango and fig.
- Bought as cherry from Chandrama Pangi.
- Washed: pulped, fermented 42 hours, washed, sun-dried about 12 days, 11.5% moisture, stored in parchment, hulled to order.
- Two offerings: green Arabica, and roasted Arabica made with a partner roastery.
- The bag on sale is a medium roast. A lighter or darker roast can be requested.

Provisional, and meant to be replaced in `src/lib/content.ts`:

- Green Arabica: 30 kg sack, ₹820 per kg.
- Roasted Arabica: 250 g whole bean, ₹540, medium roast at Ember House, Bhubaneswar.
- Cup note: jackfruit skin, jaggery, cocoa husk, dry lime. This was written as a stand-in. It is not a lab cupping.
- WhatsApp and email above.

Still not in the document:

- A roast date or shelf life.
- Whether the older illustrated 250 g bags are still in the range. They are no longer shown.

## 3. Claims we deliberately did not make

The new document does not mention organic, Fairtrade, or any other certification, so the
site does not either. The older bags said “ethically sourced”, “small batch roasted” and
“supporting local communities”. Those lines are off the site until you say they still apply
to Origin Theory.

## 4. Photography

Every image on the site is derived from your own material:

- The packaging photographs you supplied.
- Artwork lifted from the bags themselves — the ikat textile band, the botanical coffee
  branch, the drawn portrait, the hill-and-house scene. These are used as the site's
  decorative language, which is why the design looks like the packaging rather than like
  a coffee template.
- The wordmark and circular badge, background-removed from the identity files. The logo
  itself has not been redrawn or altered.

No stock photography is used anywhere.

What would lift it further:

- **Original photography** of the roastery, the roasting process, the people, and the
  beans. The site currently leans on packaging shots because that is what exists.
- **Lifestyle shots** — the coffee being brewed, served, on a café counter.
- **A high-resolution logo** as SVG or a transparent PNG. The current files were recovered
  from flattened JPEGs, which limits how large they can go.
- **A wide landscape image** for page headers. The illustrations on the bags are portrait,
  which constrains how they can be cropped.

## 5. Before it goes live

- Set `NEXT_PUBLIC_SITE_URL` to the real domain. It feeds the sitemap, the canonical URLs
  and the social share tags, and currently falls back to a placeholder.
- Send a square logo or brand image for the social share card.
- Confirm the privacy and terms pages. Orders are started on WhatsApp and confirmed when
  Kofi Manji replies. The pages are still drafts.
- Confirm the registered company name and any details that belong in the footer.
