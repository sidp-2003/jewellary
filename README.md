# Aurelia Fine Jewellery – static website

Open `index.html` to preview. Deploy by uploading the folder to Vercel / Netlify / any host.

## Client setup checklist
1. **Brand/contact:** search & replace `Aurelia`, `aurelia-jewellery.com`, phone, email, address (HTML files, `app.js`, `tools/build-products.py`).
2. **WhatsApp checkout:** set `WHATSAPP` at the top of `app.js` (country code first, no `+`).
3. **Products:** edit the `PRODUCTS` array in `app.js`, then run `python3 tools/build-products.py` to regenerate product pages, `sitemap.xml` and `404.html`.
4. **Photos:** replace the drawn illustrations with real photos (swap `art()` output for `<img>` tags) – the biggest upgrade for a premium feel.
5. **Payments:** to take online payments, connect Razorpay/Stripe, or move the catalogue to Shopify.
6. After launch, submit `sitemap.xml` to Google Search Console.

## Razorpay setup
1. Create a Razorpay account → Settings → API Keys (use Test mode first).
2. Deploy on Vercel (`npx vercel` in this folder). In Project → Settings → Environment Variables add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`. Redeploy.
3. Test with Razorpay test cards/UPI, then switch to Live keys.
Locally: `npx vercel dev` runs the site + `/api` functions (put the keys in `.env.local`, never commit them). With plain `python3 -m http.server` the Pay button falls back to a WhatsApp message.
