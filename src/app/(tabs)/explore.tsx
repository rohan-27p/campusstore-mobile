import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset, CampusColors, Spacing } from '@/constants/theme';
import { CATEGORIES } from '@/data/categories';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.headerBox}>
          <Text style={styles.title}>Explore Scaler Store</Text>
          <Text style={styles.subtitle}>
            Campus essentials guide for hostel and classroom needs.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Campus Pickup Desk</Text>
          <Text style={styles.cardBody}>
            Located at Scaler Campus Main Block Lobby. Tap any category from the Home tab to open its aisle page.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Available Aisles</Text>
          <View style={styles.aisleList}>
            {CATEGORIES.map((category) => (
              <View key={category.id} style={styles.aislePill}>
                <Text style={styles.aisleText}>{category.name}</Text>
              </View>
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
    paddingVertical: 6,
  },
  aisleText: {
    fontSize: 13,
    fontWeight: '600',
    color: CampusColors.primaryDark,
  },
});
