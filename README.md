# CampusStore

A mobile campus-essentials browsing app for **Scaler Campus** built progressively with Expo, React Native, TypeScript, and Expo Router.

## Current Milestone: Assignment 4 (`assignment-4`)

Typed campus inventory data, category-filtered product listings, and reusable `ProductCard` components.

### Changes Since Assignment 3
- Added `src/data/products.ts` exporting the `Product` type and 12 Scaler campus products across all 4 categories with numeric INR prices
- Added reusable `src/components/ProductCard.tsx` displaying product image (with `onError` fallback), 2-line title, pack quantity, formatted `₹` price, and an accessible `ADD` button
- Updated `src/app/category/[id].tsx` to filter `PRODUCTS` by `categoryId` and render filtered `ProductCard`s inside `ScrollView` with stable `id` keys
- Wired `onAdd` to display a product-specific `"Cart Coming Soon"` alert without cart state or storage, while preserving `"Category not found"` for unknown IDs

## Running Locally

```bash
npm install
npx expo start --android
```
