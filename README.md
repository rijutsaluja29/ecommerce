# Threadly — React Fashion E-commerce Store

A responsive React + Vite fashion storefront with category browsing, audience filters, search, sorting, price and size filters, wishlist, cart, persistent localStorage state, and a demo checkout flow.

## Run locally
1. Install Node.js (LTS).
2. Extract this folder and open it in VS Code.
3. In the terminal run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite.

## Included functionality
- Categories: Innerwear, Topwear, Bottomwear, Casual, Occasionwear, Footwear, Accessories
- Audience filters: Everyone, Men, Women, Kids
- Search, sort, price range, size selection and reset
- Product cards, wishlist, add-to-cart, size-specific cart lines, quantity controls and remove
- Cart and wishlist persist using localStorage
- Demo checkout form (does not collect payment)
- Responsive desktop, tablet and mobile layouts

## Important production notes
This is a front-end project/starter, not a production commerce backend. Product data is currently in `src/data.js`; cart and wishlist are stored in the browser. The checkout is explicitly a demo and does not process payments or create a real order. For a real store, add a secure backend, database, authentication, inventory/order management, shipping/tax logic, and a payment provider integration on the server. Never put secret API keys in React client code.

Product photography uses remote Unsplash image URLs and therefore requires an internet connection. Replace images with licensed product photography before publishing.
