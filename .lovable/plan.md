# Premium product preview pages

## Goal
Keep the current luxury soap storefront while giving Smooth Soap and Ghar Soap their own detailed preview pages.

## Work
- Add a dedicated `/products/$productId` page for each current product, with its own image, price, description, and clear path back to shopping.
- Link each product card on the home page to its preview, while preserving the existing cart and WhatsApp order flow.
- Add page-specific titles and descriptions, and keep product-specific claims limited to information already supplied.
- Keep ingredient-specific details out until the owner provides them.

## Technical details
- Reuse the current product images, prices, typography, and semantic color tokens.
- Share product data between the storefront and the dynamic detail page; keep navigation typed with TanStack Router.
