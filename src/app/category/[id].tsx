import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CampusColors, Spacing } from '@/constants/theme';
import { CATEGORIES } from '@/data/categories';

export default function CategoryDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const [imageFailed, setImageFailed] = useState(false);

  // normalize array params when expo router receives repeated query segments
  const categoryId = Array.isArray(id) ? id[0] : id;
  const category = CATEGORIES.find((item) => item.id === categoryId);

  const handleGoBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }
    router.replace('/(tabs)/index');
  };

  return (
    <>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {!category ? (
        <SafeAreaView style={styles.safeArea} edges={['bottom']}>
          <View style={styles.centerContainer}>
            <View style={styles.errorCard}>
              <Text style={styles.errorEyebrow}>INVALID AISLE</Text>
              <Text style={styles.errorTitle}>Category not found</Text>
              <Text style={styles.errorMessage}>
                We could not find a Scaler Campus aisle matching ID {categoryId ?? 'unknown'}.
              </Text>
              <Pressable
                onPress={handleGoBack}
                accessibilityRole="button"
                accessibilityLabel="Go back to Home"
                style={({ pressed }) => [
                  styles.backButton,
                  pressed && styles.buttonPressed,
                ]}>
                <Text style={styles.backButtonText}>Back to Home</Text>
              </Pressable>
            </View>
          </View>
        </SafeAreaView>
      ) : (
        <SafeAreaView style={styles.safeArea} edges={['bottom']}>
          <View style={styles.container}>
            <View style={styles.heroCard}>
              {imageFailed ? (
                <View style={styles.heroFallback}>
                  <Text style={styles.heroFallbackText}>
                    {category.name.slice(0, 2).toUpperCase()}
                  </Text>
                </View>
              ) : (
                <Image
                  source={{ uri: category.image }}
                  style={styles.heroImage}
                  resizeMode="cover"
                  accessibilityLabel={category.name}
                  onError={() => setImageFailed(true)}
                />
              )}
              <View style={styles.heroContent}>
                <Text style={styles.heroEyebrow}>SCALER CAMPUS AISLE</Text>
                <Text style={styles.heroTitle}>{category.name}</Text>
                <Text style={styles.heroMeta}>Category ID: {category.id}</Text>
              </View>
            </View>

            <View style={styles.placeholderCard}>
              <Text style={styles.placeholderTitle}>Products coming next</Text>
              <Text style={styles.placeholderBody}>
                Inventory items for {category.name} will be connected in Assignment 4 using typed product data and reusable cards.
              </Text>
            </View>
          </View>
        </SafeAreaView>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: CampusColors.background,
  },
  container: {
    flex: 1,
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  centerContainer: {
    flex: 1,
    padding: Spacing.lg,
    justifyContent: 'center',
  },
  heroCard: {
    backgroundColor: CampusColors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: CampusColors.border,
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: 180,
    backgroundColor: CampusColors.surfaceSoft,
  },
  heroFallback: {
    width: '100%',
    height: 180,
    backgroundColor: CampusColors.surfaceSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroFallbackText: {
    fontSize: 32,
    fontWeight: '800',
    color: CampusColors.primary,
  },
  heroContent: {
    padding: Spacing.lg,
    gap: Spacing.xs,
  },
  heroEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: CampusColors.primary,
    letterSpacing: 0.8,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: CampusColors.textPrimary,
  },
  heroMeta: {
    fontSize: 13,
    color: CampusColors.textSecondary,
  },
  placeholderCard: {
    backgroundColor: CampusColors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CampusColors.border,
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  placeholderTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: CampusColors.primaryDark,
  },
  placeholderBody: {
    fontSize: 14,
    lineHeight: 20,
    color: CampusColors.textSecondary,
  },
  errorCard: {
    backgroundColor: CampusColors.errorSurface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: CampusColors.errorBorder,
    padding: Spacing.xl,
    gap: Spacing.sm,
  },
  errorEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: CampusColors.errorText,
    letterSpacing: 0.8,
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: CampusColors.textPrimary,
  },
  errorMessage: {
    fontSize: 14,
    lineHeight: 20,
    color: CampusColors.textSecondary,
    marginBottom: Spacing.sm,
  },
  backButton: {
    alignSelf: 'flex-start',
    backgroundColor: CampusColors.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 11,
    borderRadius: 12,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: CampusColors.white,
  },
});
