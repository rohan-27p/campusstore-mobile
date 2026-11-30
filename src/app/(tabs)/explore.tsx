import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset, CampusColors, Spacing } from '@/constants/theme';
import { CATEGORIES } from '@/data/categories';
import { PRODUCTS } from '@/data/products';

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.headerBox}>
          <Text style={styles.title}>Explore Scaler Store</Text>
          <Text style={styles.subtitle}>
            Quick jump into {CATEGORIES.length} campus aisles and {PRODUCTS.length} stocked essentials.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Campus Pickup Desk</Text>
          <Text style={styles.cardBody}>
            Located at Scaler Campus Main Block Lobby, open daily from 8 AM to 11 PM for quick student pickups between lectures.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Browse Aisles Directly</Text>
          <Text style={styles.cardBody}>
            Tap any aisle below to open its FlatList product catalog.
          </Text>
          <View style={styles.aisleList}>
            {CATEGORIES.map((category) => (
              <Pressable
                key={category.id}
                onPress={() =>
                  router.push({
                    pathname: '/category/[id]',
                    params: { id: category.id },
                  })
                }
                accessibilityRole="button"
                accessibilityLabel={`Open ${category.name}`}
                style={({ pressed }) => [
                  styles.aislePill,
                  pressed && styles.aislePillPressed,
                ]}>
                <Text style={styles.aisleText}>{category.name}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: CampusColors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.lg,
    paddingBottom: BottomTabInset + Spacing.xl,
    gap: Spacing.lg,
  },
  headerBox: {
    backgroundColor: CampusColors.primary,
    borderRadius: 18,
    padding: Spacing.lg,
    gap: Spacing.xs,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: CampusColors.white,
  },
  subtitle: {
    fontSize: 14,
    color: CampusColors.primarySoft,
  },
  card: {
    backgroundColor: CampusColors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CampusColors.border,
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: CampusColors.textPrimary,
  },
  cardBody: {
    fontSize: 14,
    lineHeight: 20,
    color: CampusColors.textSecondary,
  },
  aisleList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  aislePill: {
    backgroundColor: CampusColors.surfaceSoft,
    borderWidth: 1,
    borderColor: CampusColors.primarySoft,
    borderRadius: 999,
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
  },
  aislePillPressed: {
    opacity: 0.75,
  },
  aisleText: {
    fontSize: 13,
    fontWeight: '600',
    color: CampusColors.primaryDark,
  },
});
