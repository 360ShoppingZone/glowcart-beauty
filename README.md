# GlowCart Beauty — starter website

A responsive static affiliate-storefront starter. Open `index.html` in a browser to preview it.

## Included
- Responsive home page and beauty-store branding
- Search and category filters
- Demonstration product cards
- Safe placeholder behaviour until affiliate URLs are configured
- Affiliate disclosure language

## Before going live
1. A parent/guardian should handle any affiliate account and required legal/payment arrangements because the site owner is under 18.
2. Review Amazon Associates eligibility and policies for the marketplace you intend to use.
3. Apply to the relevant Amazon Associates programme. Do not use another person's account without their permission and oversight.
4. Only after approval, configure the official Amazon product-data/API access available to that account and marketplace.
5. Replace demo entries in `products.js` with permitted product information and valid affiliate URLs. Follow Amazon's image, price, refresh, attribution, and disclosure rules.
6. Add a privacy policy, contact page, terms, and a clear affiliate disclosure before launch.
7. Deploy the folder to a hosting provider and connect a domain.

## Product data
Edit `products.js`. Each entry uses:
- `name`
- `category` (`Skincare`, `Makeup`, `Haircare`, or `Bodycare`)
- `description`
- `tag`
- `style`
- `url` (must be a valid HTTPS affiliate URL to enable the button)

The current entries are explicitly demonstrations, not real Amazon listings. No Amazon scraping or automatic import is included yet. Automatic importing requires approved official API access and secure server-side credentials; never put API secrets in browser JavaScript.
