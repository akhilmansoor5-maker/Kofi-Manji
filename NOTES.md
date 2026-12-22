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

The site shows no prices, at the client's request. Still stand-ins and still shown: the pack
sizes (30 kg sack, 250 g bag). Change them in `coffees` when they are set.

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

- Green Arabica: 30 kg sack.
- Roasted Arabica: 250 g whole bean, medium roast at Ember House, Bhubaneswar.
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

## 4. Photography and design

The December 2026 redesign answers the client's feedback: the brown and cream palette did not
land, and the site looked AI-made. It now uses only the photographs in `public/images/origin`,
listed in `src/lib/photos.ts`. The colours in `globals.css` come from those photographs: the
blue picking basket, the red and green drying court, the yellow blouse.

- `public/images/hero` and `public/images/products` hold AI-polished versions of the same
  scenes. No page uses them. Do not bring them back.
- The green and roasted bean close-ups are stand-ins until there is a photograph of the real pack.
- Client photographs are in a private Drive folder and still have to be added.
- Confirm who the people in the photographs are, and that they agreed to appear, before naming anyone.
- The regional history and taste description come from "The Origin of Koraput Coffee" (PDF).
- The brand book and its PDFs still show the earlier palette and fonts.

## 5. Before it goes live

- Set `NEXT_PUBLIC_SITE_URL` to the real domain. It feeds the sitemap, the canonical URLs
  and the social share tags, and currently falls back to a placeholder.
- Send a square logo or brand image for the social share card.
- Confirm the privacy and terms pages. Orders are started on WhatsApp and confirmed when
  Kofi Manji replies. The pages are still drafts.
- Confirm the registered company name and any details that belong in the footer.
