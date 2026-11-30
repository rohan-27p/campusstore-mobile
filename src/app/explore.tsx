import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset, CampusColors, Spacing } from '@/constants/theme';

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
            Located at Scaler Campus Main Block Lobby. Browse available categories from the Home tab before heading down between lectures.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Upcoming Aisles</Text>
          <Text style={styles.cardBody}>
            Stationery and Notes, Late-Night Snacks, Study Gear, and Bottles and Room essentials are being organized for quick browsing.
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
});
