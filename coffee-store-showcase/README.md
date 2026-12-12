# Coffee & Us — React Product Showcase

A responsive single-page coffee-store showcase and administrator portal built with React, TypeScript, Vite, React Router, React hooks, and a simulated localStorage backend.

## Features

- Landing page describing the store and highlighting products.
- Product catalogue with dynamic search by name, description, flavor, or origin.
- Add-product form with validation.
- Product detail/edit route to change name, description, flavor, origin, and price.
- Client-side navigation using React Router.
- Simulated GET, POST, and PATCH requests in `src/services/mockApi.ts`.
- Persistent mock data using browser `localStorage`.
- Shared application state using Context API and `useReducer`.
- Unit and interaction tests using Vitest and React Testing Library.
- Responsive layout for desktop, tablet, and mobile.

## Requirements

- Node.js 18 or later
- npm

## Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build and tests

```bash
npm run build
npm test
```

## Routes

| Route | Purpose |
|---|---|
| `/` | Landing page |
| `/products` | Product catalogue and search |
| `/products/new` | Add a product |
| `/products/:id` | View/edit a product |
| `*` | Not-found page |

## Project structure

```text
src/
├── components/
│   ├── Layout.tsx
│   ├── ProductCard.tsx
│   └── ProductForm.tsx
├── context/
│   └── ProductContext.tsx
├── data/
│   └── initialData.ts
├── pages/
│   ├── AddProductPage.tsx
│   ├── HomePage.tsx
│   ├── NotFoundPage.tsx
│   ├── ProductDetailPage.tsx
│   └── ProductsPage.tsx
├── services/
│   └── mockApi.ts
├── test/
│   ├── ProductsPage.test.tsx
│   └── setup.ts
├── App.tsx
├── main.tsx
├── styles.css
└── types.ts
```

## State management

`ProductProvider` owns the shared product data. `useReducer` handles loading, errors, and product updates. The custom `useProducts` hook exposes the state and operations to components. `useState` is used for form fields and search text, while `useMemo` filters products and `useCallback` keeps context operations stable.

## Simulated backend

`mockApi.ts` simulates asynchronous network requests with a short delay:
- `getStoreData()` — GET-like request to load the store.
- `createProduct()` — POST-like request to add a product.
- `updateProduct()` — PATCH-like request to edit a product.

The data is saved to `localStorage`, so changes remain after refreshing the browser. This is a frontend simulation, not a real remote database or production API.

To reset the demo data, open the browser developer console and run:

```js
localStorage.removeItem("coffee-us-store-data");
location.reload();
```

## Data model

The initial data follows the assignment's mock-up format: a `store_info` array and a `coffee` array. Each coffee item has an `id`, `name`, `description`, `flavor`, `origin`, and `price`.

## Testing

The included tests check that products load, search filters the list, and an empty state appears when there are no matches. Run `npm test` to execute them.

## Maintenance notes

- Keep reusable UI in `components/`.
- Keep route-level screens in `pages/`.
- Keep API-related logic in `services/`.
- Keep shared state in `context/`.
- Add tests when adding new form validation, routes, or state transitions.
- Replace `mockApi.ts` with real API calls when a backend becomes available.
