# CampusStore

A mobile campus-essentials browsing app for **Scaler Campus** built progressively with Expo, React Native, TypeScript, and Expo Router.

## Current Milestone: Assignment 1 (`assignment-1`)

Static CampusStore Home screen built with React Native core primitives and a crisp blue-and-white campus theme.

### Implemented in Milestone 1
- Safe-area aware layout using `SafeAreaView` (`react-native-safe-area-context`)
- Blue-and-white Scaler campus header featuring the app name, `"Ready for your next class"` tagline, location bar, and horizontal `flexDirection: 'row'` rows
- Uncontrolled search `TextInput` with an informative placeholder
- `ScrollView` containing the campus highlights banner and `"Shop by Category"` introduction section
- Centralized colors and spacing tokens in `src/constants/theme.ts` and organized styles via `StyleSheet.create`

## Running Locally

```bash
npm install
npx expo start --android
```
