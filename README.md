# Easy Store

Easy Store is a MERN e-commerce project. It connects a React storefront to a Node.js and Express API backed by MongoDB.

- [Live storefront](https://easy-store-frontend.vercel.app/)
- [Frontend source code](https://github.com/manumohan5665-prog/easy-store-frontend)
- [Live Products API](https://ecommerce-backend-i0dh.onrender.com/api/products)

## Features

- Browse products with photos, prices, search, category filters, and sorting.
- View product details and manage cart quantities.
- Sign in and access protected pages using JWT authentication.
- Place an order, view order history, and edit your profile.
- See personalized product recommendations based on purchase history.
- Validate the contact form in the browser. The form does not send messages.

## Tech stack

React, Vite, React Router, Redux Toolkit, Axios, Bootstrap, Node.js, Express, MongoDB, and RapidMiner. The frontend is deployed on Vercel and the backend on Render.

## Run the frontend locally

```bash
npm install
```

Create `.env.local` next to `package.json` and add:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the backend on port `5000`, then run:

```bash
npm run dev
```

Open the local URL printed by Vite. To generate a production build, run `npm run build`.

## How recommendations work

The backend exports order items as CSV. Items with the same order ID are grouped into a basket. RapidMiner's FP-Growth operator finds products bought together. A verified pair is saved in `data/recommendationPairs.json` in the backend.

When a signed-in customer opens Recommendations, the API checks that pair against their order history and suggests the other product if it is in stock and the customer has not already bought it.

## Live verification

- The catalog loads, and `/cart` opens directly.
- Sign-in returns the customer to the protected My Orders page.
- A test order appears in order history, and the cart clears after checkout.
- A recommended product appears and opens the correct detail page.