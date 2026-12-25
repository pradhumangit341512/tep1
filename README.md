# The Egg Press website

Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages

| Route | What it is |
|---|---|
| `/` | Hero, new dishes, house favourites, categories, how to order, pledge, catering teaser, Swiggy/Google |
| `/menu` | Full menu: sticky search and filters, Tandoori Specials, Bestsellers, pure-veg switch, Add buttons, menu PDF |
| `/about` | Our story, numbers, pledge |
| `/catering` | Event enquiry form (opens WhatsApp with the details filled in) |
| `/gallery` | Food photos or illustrated categories |
| `/contact` | Call / WhatsApp / Swiggy / Google cards, map, FAQ |
| 404, `/sitemap.xml`, `/robots.txt` | Included |

**Ordering:** customers tap *Add* on dishes, open the *Order* panel, and
pick Pickup or Home delivery (address needed for delivery), and press *Send order on WhatsApp*. WhatsApp opens with the order and total already
written. There is no server or payment: the customer sends the message and you
confirm it with them. The cart is remembered in their browser.

## Things to set (do these before promoting the site)

Open `lib/site.ts`. The four settings at the top can be typed straight in, or set as
environment variables on Vercel (Project → Settings → Environment Variables).

| What | `lib/site.ts` | Vercel variable |
|---|---|---|
| Your restaurant's Swiggy page | `SWIGGY_URL` | `NEXT_PUBLIC_SWIGGY_URL` |
| Full street address | `ADDRESS` | `NEXT_PUBLIC_ADDRESS` |
| Opening hours | `HOURS` | `NEXT_PUBLIC_HOURS` |
| Instagram page | `INSTAGRAM` | `NEXT_PUBLIC_INSTAGRAM` |
| Site address (custom domain) | `url` | `NEXT_PUBLIC_SITE_URL` (default `https://tep1-two.vercel.app`) |
| WhatsApp number (digits, with 91) | `whatsapp` | `NEXT_PUBLIC_WHATSAPP` |
| Google Analytics ID (`G-…`) | | `NEXT_PUBLIC_GA_ID` |
| Search Console verification token | | `NEXT_PUBLIC_GSC_VERIFICATION` |

While the Swiggy link is empty, all "Order on Swiggy" buttons are hidden (so nobody lands on the wrong page).
Address and hours appear on Contact and in the footer. The street address also appears in structured data.

After connecting a custom domain, set `NEXT_PUBLIC_SITE_URL` to it, redeploy, and submit
`https://your-domain/sitemap.xml` in Google Search Console.

## Launch a new dish

1. Add one entry at the top of [lib/launches.ts](lib/launches.ts). Give it a unique lowercase ID with hyphens, an existing category ID from [lib/menu.ts](lib/menu.ts), a name, price in rupees, a short description and `promote: true`. Use a vegetarian category only for confirmed vegetarian dishes.
2. Optionally save a real photo with the matching ID in `public/photos/`. Otherwise a category illustration is generated automatically. Review the artwork and prices before publishing.
3. Run `npm run build` and redeploy. Restart `npm run dev` when adding a new ID during development. Update the separate PDF if necessary.
4. The first two promoted entries appear on the homepage. All promoted dishes appear at `/menu#new`. Share a specific dish using `/menu#dish-egg-bhurji-roll` with its ID. Share the deployed URL, since local links only work on your computer.
5. Change `promote` to `false` and redeploy when the promotion ends. The item stays orderable. With no active promotions the launch section and tab disappear.

## Adding dish photos

See [the list of dish filenames](PHOTO-GUIDE.md). Place images directly in `public/photos/` and rebuild. The catalogue, featured dishes and gallery pick them up automatically. Keep item IDs stable when renaming dishes so saved carts and photos still match.

## Optional curated photography

1. Put image files (WebP/JPG, about 1200px wide) in `public/photos/`.
2. Register them in `lib/photos.ts`:
   - `photos`: Gallery page and the home-page strip
   - `categoryPhotos`: one banner per menu section (key = category id)
   - `itemPhotos`: a thumbnail next to one dish (key = exact dish name, e.g. `"Special Veg Cheese Burger"`)

## Menu

- Dishes and prices live in `lib/menu.ts` and `lib/launches.ts`. **Tandoori Specials** is built automatically from every dish tagged `"tandoori"`.
- **Bestsellers** filter = the dishes listed in `signatures` at the bottom of `lib/menu.ts`.
- Menu PDF (View / Download buttons): `public/menu/the-egg-press-menu.pdf`. Replace the file to update it.

## Structure

```
app/          pages (/, menu, about, catering, gallery, contact), layout, template, sitemap, robots
components/   Navbar, Footer, Hero, MenuExplorer, CartDrawer, AddButton, forms, FAQ, ...
lib/          menu data, site settings, cart state, photos
public/       logo, Swiggy icon
```

## Deploy

Vercel is the easiest: push the folder to GitHub, import it on vercel.com,
add the env vars above, deploy.

# tep1
