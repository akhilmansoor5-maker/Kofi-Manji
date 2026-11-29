# Kofi Manji — what the site still needs from you

The site now follows the Origin Theory document in `gallery/` and the stacked wordmark
(the bean in the O). The earlier “medium roast, 250 g, chocolate and nut” story came from
the old packaging and has been taken off the site, because the new document describes a
different product: one lot from Kudubgram, sold green or roasted, with roasting done by a
partner.

## 1. Contact details — blocking

Everything on the site today comes from the files you supplied: the digital identity HTML,
the Canva brand board PDF, and the seven packaging photographs. Nothing about the company,
the coffee or its origins has been invented to fill a gap.

Origin facts still come only from that document. Prices, the partner roaster, the cup
note, the email and the WhatsApp number are stand-ins, marked in `src/lib/content.ts`,
so the shop can be shown. Replace them before taking real orders.

## 1. Contact details — stand-ins are live

The site is showing provisional contact details so the shop can be used. Replace them in
`src/lib/content.ts` before treating orders as real:

```ts
export const contact = {
  email: "hello@kofimanji.com",
  phone: "+91 98765 43210",
  whatsapp: "+91 98765 43210",
```

Setting `email` makes the enquiry forms open the visitor’s mail app. Setting `whatsapp`
makes every Order button open WhatsApp with a prefilled message.

Also replace `roaster` in the same file. It is currently Ember House, Bhubaneswar.

## 1b. How contact used to work

Edit `contact` in `src/lib/content.ts`:

```ts
export const contact = {
  email: null,     // e.g. "hello@kofimanji.com"  → forms switch to real sending
  phone: null,     // e.g. "+91 ..."
  whatsapp: null,  // international format, digits only are fine
  city: "Odisha, India",
  social: [],      // e.g. [{ label: "Instagram", href: "https://..." }]
};
```

Each field appears on the contact page only when it is filled in, so partial information is
fine. Setting `email` is what turns the enquiry forms from "copy this" into a working send.

If you would rather enquiries went to a form service or your own backend instead of email,
say so and the submit handler can post to it instead.

Also needed: a street or postal address, if you want one published. The site currently
says Koraput, Odisha, which is as specific as the Origin Theory document gets.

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
