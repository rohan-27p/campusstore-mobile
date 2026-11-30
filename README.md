# CampusStore

A mobile campus-essentials browsing app for **Scaler Campus** built progressively with Expo, React Native, TypeScript, and Expo Router.

## Current Milestone: Assignment 3 (`assignment-3`)

Dynamic category navigation using a root Stack navigator, native bottom tabs, and dynamic route parameters.

### Changes Since Assignment 2
- Refactored `src/app/_layout.tsx` to a root Expo Router `Stack` wrapping `(tabs)` and `category/[id]`
- Added `src/app/(tabs)/_layout.tsx` preserving the native `Home` and `Explore` tab navigator
- Updated `Home` category cards to push `/category/[id]` via `useRouter` instead of showing an alert
- Created `src/app/category/[id].tsx` reading typed `useLocalSearchParams`, matching `CATEGORIES.find(...)`, setting dynamic `Stack.Screen` titles (`category?.name ?? 'Category'`), showing `"Products coming next"`, and handling invalid IDs with `"Category not found"`

## Running Locally

```bash
npm install
npx expo start --android
```
