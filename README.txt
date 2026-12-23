# Durga Electronics AI Review Page

This is a deployable Cloudflare Worker + static website bundle.

## What it does
- One mobile-friendly review page.
- Customer selects their own star rating and gives genuine feedback.
- Cloudflare Workers AI drafts a review using only those supplied facts.
- Customer checks the suggestion and chooses to continue to the supplied Google listing.
- Nothing is submitted automatically.

## Important Google limitation
Google Maps does not offer a supported external-site method to insert review text and select a rating automatically in the Google review composer. The final button opens the Google link supplied by the shop. The customer may need to enter the review and rating in Google themselves.

The supplied link is `https://share.google/K3iDRL494HmSh4hY2`. It is used as provided, but should be tested by the shop owner. For best results, replace it in `public/index.html` with the dedicated review link from Google Business Profile (Business Profile > Read reviews > Get more reviews > Copy link).

## Deploy free using Cloudflare
1. Create/sign in to a Cloudflare account: https://dash.cloudflare.com/sign-up
2. Install Node.js on a computer, then open a terminal in this folder.
3. Run: `npm install -D wrangler`
4. Run: `npx wrangler login`
5. Run: `npx wrangler deploy`
6. In Cloudflare dashboard, open Workers & Pages and confirm the AI binding named `AI` is enabled for this Worker. The config in this project declares it; if prompted, add Workers AI binding `AI`.
7. Open the `*.workers.dev` URL printed after deployment and test the page and AI generation.

Workers Free includes a limited daily AI allowance; usage above free allocation may require a paid plan. Hosting/provider availability and terms can change.

## Final QR code
Do not print a QR until deployment is successful and the final `*.workers.dev` URL is known. Then create a QR that encodes that exact URL. The QR remains the same while the deployed URL remains active. No free hosting provider can guarantee permanent uptime forever.
