# ZAZA

A working, mobile-first storefront for ZAZA, a fashion house in Cairo.

Static site: plain HTML, CSS and vanilla JavaScript. No build step, no dependencies.

## Pages

- `index.html` the opening film, with the ZAZA wordmark and one line of copy
- `home.html` video hero with the product sheet scrolling over it, chips, new in, categories
- `categories.html` all 20 departments and the style tag row
- `category.html?c=dresses` listing with sub-category circles, filter chips, sort and skeleton loading
- `product.html?id=p12` gallery, colour and size pickers, quantity, delivery, accordions, complete the look
- `bag.html`, `checkout.html`, `order.html` cart, three-step checkout, order tracking
- `wishlist.html`, `profile.html`, `search.html`
- `stylist.html` the stylist conversation with outfit cards
- `learn.html` and `learn.html?a=linen-creases` the fashion school and article pages
- `about.html`, `contact.html`, `faq.html`, `shipping.html`, `size-guide.html`, `privacy.html`, `terms.html`

## Notes

- Bag and wishlist persist in `localStorage`; counts and totals are computed from the same cart.
- Prices are in EGP. Delivery is free over EGP 1,500, otherwise EGP 60.
- Photography is hot-linked from Pexels under the Pexels licence. The opening film is a 16 second
  vertical loop built from two Pexels clips (blue satin in motion, ivory fabric folds) and two
  Pexels stills, graded to midnight blue and silver and encoded with ffmpeg.
- Payments are not processed. This is a demonstration storefront.
