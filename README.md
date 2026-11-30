# CampusStore

A mobile campus-essentials browsing app for **Scaler Campus**, built progressively across five assignments using Expo, React Native core components, TypeScript, and Expo Router.

## Theme & Scope

- **Campus Identity**: Scaler Campus (Main Block micro-market)
- **Color Palette**: Crisp blue and white (`#1D4ED8` primary blue, `#F4F7FC` paper background, `#FFFFFF` cards, `#DCE6F5` borders)
- **Syllabus Scope**: Strictly Class 1 and Class 2 concepts (`View`, `Text`, `SafeAreaView`, `StyleSheet`, `ScrollView`, `TextInput`, `Pressable`, `Image`, `Alert`, `FlatList`, `useState`, typed props/callbacks, Expo Router `Stack`, native `Tabs`, dynamic `[id]` route, `find`, `filter`, optional chaining, nullish fallback)

## Navigation Flow

```text
Root Stack (src/app/_layout.tsx)
 ├── (tabs) [headerShown: false] (src/app/(tabs)/_layout.tsx)
 │    ├── Home Tab (src/app/(tabs)/index.tsx)
 │    │    ├── Controlled Search Bar + Clear + Preview ("Searching for: ...")
 │    │    └── 2-Column Category Grid -> router.push({ pathname: '/category/[id]', params: { id } })
 │    └── Explore Tab (src/app/(tabs)/explore.tsx)
 │         └── Campus Pickup Desk Info + Direct Category Pills -> /category/[id]
 └── category/[id] (src/app/category/[id].tsx)
      ├── Invalid ID (e.g. /category/999) -> "Category not found" card + Back to Home
      └── Valid ID -> Stack title = category?.name ?? 'Category'
           └── 2-Column FlatList (numColumns={2})
                ├── ListHeaderComponent: Category Hero + Item Count
                ├── ListEmptyComponent: Valid category with 0 items state
                └── ProductCard -> ADD button triggers product-specific Alert
```

## Folder Tree

```text
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    app-tabs.tsx
    app-tabs.web.tsx
    CategoryCard.tsx
    ProductCard.tsx
  constants/
    theme.ts
  data/
    categories.ts
    products.ts
screenshots/
  a1-home.png
  a1-explore.png
  a2-search.png
  a2-grid.png
  a2-alert.png
  a3-category.png
  a3-invalid.png
  a4-products.png
  a4-add-alert.png
  a5-flatlist.png
  a5-empty.png
```

## TypeScript Models

`src/data/categories.ts`:
```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};
```

`src/data/products.ts`:
```ts
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

## Test Scenarios Verified on Android Emulator (`Medium_Phone`)

1. **Assignment 1 — Static Home & Tabs**: Verified CampusStore header, tagline (`Ready for your next class`), Scaler campus row (`flexDirection: 'row'`), uncontrolled search input, `ScrollView` category intro, and `Explore` tab navigation.
2. **Assignment 2 — Controlled Search & Category Grid**: Typed `"notebook"` to verify conditional `Clear` button and `"Searching for: notebook"` preview without filtering categories; cleared search; tapped category card to confirm `Alert`.
3. **Assignment 3 — Stack + Tabs + Dynamic Route**: Tapped category cards to open `/category/[id]` with dynamic `Stack.Screen` title; navigated to `/category/999` to verify `"Category not found"` view and Back navigation.
4. **Assignment 4 — Typed Products & Cards**: Verified all 12 products filter cleanly into their 4 matching categories (`>=3` items each), numeric INR pricing renders as `₹{price}`, and `ADD` fires a product-specific `"Cart Coming Soon"` alert.
5. **Assignment 5 — Two-Column FlatList & Empty/Invalid States**: Verified `FlatList` (`numColumns={2}`, `columnWrapperStyle`, `ListHeaderComponent`) across categories; verified `ListEmptyComponent` by temporarily setting `categoryProducts` to `[]` while keeping `/category/999` distinct.

## Screenshots

| Home & Search (`a2-search.png`) | Category Grid (`a2-grid.png`) |
| --- | --- |
| ![Home Search](screenshots/a2-search.png) | ![Category Grid](screenshots/a2-grid.png) |

| Two-Column FlatList (`a5-flatlist.png`) | Empty Category (`a5-empty.png`) | Invalid Category (`a3-invalid.png`) |
| --- | --- | --- |
| ![FlatList Catalog](screenshots/a5-flatlist.png) | ![Empty Aisle](screenshots/a5-empty.png) | ![Invalid Route](screenshots/a3-invalid.png) |

## Milestone Progression

- `assignment-1`: Static CampusStore Home shell and Scaler blue-and-white theme
- `assignment-2`: Controlled search state, `Category` data model, `CategoryCard`, and 2-column `flexWrap` grid
- `assignment-3`: Root `Stack` + native `(tabs)` layout + dynamic `category/[id]` route with invalid ID fallback
- `assignment-4`: `Product` model (12 campus items), `ProductCard`, category filtering, and placeholder `ADD` alert
- `assignment-5`: Two-column `FlatList` catalog with header, empty state, and final README documentation

## Running Locally

```bash
npm install
npx expo start --android
```
