# The Egg Press • Google setup

## Business Profile draft

Check the [existing Maps listing](https://www.google.com/maps/search/?api=1&query=The%20Egg%20Press%2C%20Jagatpura%2C%20Jaipur&query_place_id=ChIJ9UyM0o3JbTkRO_QD1T8BOXE) against the storefront and phone before editing. [Claim or verify the existing listing](https://support.google.com/business/answer/2911778) with the owner's Google account if needed. Avoid creating a second listing for the same business.

| Field | Proposed value |
|---|---|
| Business name | The Egg Press |
| Primary category | Restaurant, or the most specific accurate category available |
| Phone | +91 91163 46573 |
| Website | https://tep1-two.vercel.app/ |
| Menu | https://tep1-two.vercel.app/menu |
| Location | Confirm the full street address, PIN code, locality and map pin with the owner |
| Hours | Confirm opening and closing times by day, including days off |
| Service options | Confirm pickup, delivery and catering |
| Logo | public/logo.png |

### Suggested description

The Egg Press serves made-to-order egg dishes in Jagatpura, Jaipur. Choose from omelettes, egg rolls, bhurji, half fry, egg curry, biryani and tandoori specials. Our vegetarian menu includes paneer rolls, burgers, rice and noodles. Contact us for pickup, home delivery or catering for parties and office lunches.

### Before publishing

Confirm the Jagatpura locality and all service options. Use genuine photos of the storefront, sign, kitchen and dishes. Keep the illustrated menu on the website. Ask customers for honest reviews using the verified profile’s review link.

## Google Search Console

1. Use the owner’s [Search Console](https://search.google.com/search-console/) account to add or select the URL prefix https://tep1-two.vercel.app/.
2. For HTML tag verification, set NEXT_PUBLIC_GSC_VERIFICATION in Vercel to the verification tag's content value. Redeploy and click Verify in Search Console.
3. Submit https://tep1-two.vercel.app/sitemap.xml under Sitemaps. Inspect the homepage, menu and category URLs in URL Inspection.
4. Review queries, clicks and impressions by page after Google processes the site. Compare 28-day periods for local searches such as “egg roll Jagatpura” or “omelette Jaipur”.

Set NEXT_PUBLIC_ADDRESS, NEXT_PUBLIC_PIN_CODE and NEXT_PUBLIC_HOURS in Vercel once confirmed. Rebuild and compare the contact page with the verified Google listing.

Run `node scripts/check-seo.cjs https://tep1-two.vercel.app` to check public pages after deployments. These checks do not report Google indexing or ranking.
