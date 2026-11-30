# CampusStore

A mobile campus-essentials browsing app for **Scaler Campus** built progressively with Expo, React Native, TypeScript, and Expo Router.

## Current Milestone: Assignment 2 (`assignment-2`)

Interactive Home screen with controlled search state and a data-driven two-column category grid.

### Changes Since Assignment 1
- Added controlled search state (`useState`) with a conditional `Clear` button and `"Searching for: ..."` preview when trimmed input is nonempty
- Added `src/data/categories.ts` exporting the `Category` type and 4 Scaler campus categories
- Added reusable `src/components/CategoryCard.tsx` with typed props, accessible `Pressable`, remote image rendering, and `onError` fallback state
- Rendered a responsive two-column `flexWrap` category grid on Home with `Alert` feedback on category tap while preserving the Assignment 1 layout

## Running Locally

```bash
npm install
npx expo start --android
```
