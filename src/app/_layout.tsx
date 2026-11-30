import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';

import { CampusColors } from '@/constants/theme';

export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="category/[id]"
          options={{
            title: 'Category',
            headerStyle: { backgroundColor: CampusColors.primary },
            headerTintColor: CampusColors.white,
            headerTitleStyle: { fontWeight: '700' },
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}
