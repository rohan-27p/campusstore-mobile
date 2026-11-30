import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset, CampusColors, Spacing } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.headerCard}>
          <View style={styles.headerTopRow}>
            <View style={styles.brandBlock}>
              <Text style={styles.appName}>CampusStore</Text>
              <Text style={styles.tagline}>Ready for your next class</Text>
            </View>
            <View style={styles.campusBadge}>
              <Text style={styles.campusBadgeText}>Scaler</Text>
            </View>
          </View>

          <View style={styles.locationRow}>
            <Text style={styles.locationText}>Scaler Campus • Main Block</Text>
            <Text style={styles.hoursText}>8 AM - 11 PM</Text>
          </View>
        </View>

        <View style={styles.searchContainer}>
          <Text style={styles.searchLabel}>Search Campus Essentials</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, desk gear, bottles..."
            placeholderTextColor={CampusColors.textMuted}
            accessibilityLabel="Search campus essentials"
          />
        </View>

        <View style={styles.infoBanner}>
          <Text style={styles.bannerEyebrow}>SCALER MICRO-MARKET</Text>
          <Text style={styles.bannerTitle}>Everything stocked between classes</Text>
          <Text style={styles.bannerBody}>
            Browse stationery, study gear, hydration bottles, and late-night snacks available right on campus.
          </Text>
          <View style={styles.highlightsRow}>
            <View style={styles.highlightChip}>
              <Text style={styles.highlightText}>Campus Pickup</Text>
            </View>
            <View style={styles.highlightChip}>
              <Text style={styles.highlightText}>Student Prices</Text>
            </View>
            <View style={styles.highlightChip}>
              <Text style={styles.highlightText}>Hostel Ready</Text>
            </View>
          </View>
        </View>

        <View style={styles.categoryIntroCard}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>
            Explore stationery for lectures, late-night hostel snacks, study gear, and daily room essentials for Scaler students. Category cards will appear here in the next milestone.
          </Text>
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
  headerCard: {
    backgroundColor: CampusColors.primary,
    borderRadius: 20,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  brandBlock: {
    flex: 1,
    gap: Spacing.xs,
  },
  appName: {
    fontSize: 26,
    fontWeight: '800',
    color: CampusColors.white,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 14,
    fontWeight: '500',
    color: CampusColors.primarySoft,
  },
  campusBadge: {
    backgroundColor: CampusColors.white,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: 999,
  },
  campusBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: CampusColors.primary,
  },
  locationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.22)',
  },
  locationText: {
    fontSize: 13,
    fontWeight: '600',
    color: CampusColors.white,
  },
  hoursText: {
    fontSize: 12,
    fontWeight: '600',
    color: CampusColors.primarySoft,
  },
  searchContainer: {
    backgroundColor: CampusColors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CampusColors.border,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  searchLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: CampusColors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  searchInput: {
    backgroundColor: CampusColors.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: CampusColors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: 11,
    fontSize: 15,
    color: CampusColors.textPrimary,
  },
  infoBanner: {
    backgroundColor: CampusColors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: CampusColors.border,
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  bannerEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    color: CampusColors.primary,
    letterSpacing: 0.8,
  },
  bannerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: CampusColors.textPrimary,
  },
  bannerBody: {
    fontSize: 14,
    lineHeight: 20,
    color: CampusColors.textSecondary,
  },
  highlightsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  highlightChip: {
    backgroundColor: CampusColors.surfaceSoft,
    borderWidth: 1,
    borderColor: CampusColors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  highlightText: {
    fontSize: 12,
    fontWeight: '600',
    color: CampusColors.primaryDark,
  },
  categoryIntroCard: {
    backgroundColor: CampusColors.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: CampusColors.border,
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: CampusColors.textPrimary,
  },
  sectionIntro: {
    fontSize: 14,
    lineHeight: 21,
    color: CampusColors.textSecondary,
  },
});
