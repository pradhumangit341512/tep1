# The Egg Press • Google setup

## Business Profile draft

Check the [existing Maps listing](https://www.google.com/maps/search/?api=1&query=The%20Egg%20Press%2C%20Jagatpura%2C%20Jaipur&query_place_id=ChIJ9UyM0o3JbTkRO_QD1T8BOXE) against the storefront and phone before editing. [Claim or verify the existing listing](https://support.google.com/business/answer/2911778) with the owner's Google account if needed. Avoid creating a second listing for the same business.

| Field | Proposed value |
|---|---|
| Business name | The Egg Press |
| Primary category | Fast food restaurant |
| Phone | +91 91163 46573 |
| Website | https://www.theeggpress.in/ |
| Menu | https://www.theeggpress.in/menu |
| Location | Capital High Street Food Cart, opposite AU Bank, Jagatpura, Jaipur, Rajasthan 302017 |
| Hours | Daily, 5:30 PM – 11:30 PM (Google Business Profile) |
| Service options | Confirm pickup, delivery and catering |
| Logo | public/logo.png |

### Suggested description

The Egg Press is an evening food cart opposite AU Bank at Capital High Street in Jagatpura, Jaipur. We serve egg dishes made to order, from classic anda bhurji and double egg rolls to cheese masala omelettes and smoky tandoori egg bhurji. Try an Egg Bhurji Roll for a snack on the go, or choose egg curry or anda biryani for dinner. Our vegetarian menu includes paneer rolls, burgers, noodles and rice. Visit the cart or message us on WhatsApp for pickup.

### Before publishing

Confirm the Jagatpura locality and all service options. Use genuine photos of the storefront, sign, kitchen and dishes. Keep the illustrated menu on the website. Ask customers for honest reviews using the verified profile’s review link.

## Google Search Console

1. Use the owner’s [Search Console](https://search.google.com/search-console/) account to add or select the URL prefix https://www.theeggpress.in/.
2. Keep public/googlecdb7007e5f32b99e.html deployed. Check that the HTML file method for the selected Google account and URL prefix requests that exact filename, then click Verify in Search Console.
3. Use https://www.theeggpress.in/sitemap.txt under Sitemaps. This is the sitemap Google successfully read. The XML version at /sitemap.xml remains available with identical URLs. Inspect the homepage, menu and category URLs in URL Inspection.
4. Review queries, clicks and impressions by page after Google processes the site. Compare 28-day periods for local searches such as “egg roll Jagatpura” or “omelette Jaipur”.

Set NEXT_PUBLIC_ADDRESS, NEXT_PUBLIC_PIN_CODE and NEXT_PUBLIC_HOURS in Vercel once confirmed. Rebuild and compare the contact page with the verified Google listing.

Run `node scripts/check-seo.cjs https://www.theeggpress.in` to check public pages after deployments. These checks do not report Google indexing or ranking.
