import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  TabTriggerSlotProps,
  TabListProps,
} from 'expo-router/ui';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { CampusColors, Spacing } from '@/constants/theme';

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={styles.slot} />
      <TabList asChild>
        <CustomTabList>
          <TabTrigger name="home" href="/index" asChild>
            <TabButton>Home</TabButton>
          </TabTrigger>
          <TabTrigger name="explore" href="/explore" asChild>
            <TabButton>Explore</TabButton>
          </TabTrigger>
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}

export function TabButton({ children, isFocused, onPress }: TabTriggerSlotProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.tabButton, isFocused && styles.tabButtonActive]}>
      <Text style={[styles.tabText, isFocused && styles.tabTextActive]}>
        {children}
      </Text>
    </Pressable>
  );
}

export function CustomTabList(props: TabListProps) {
  return (
    <View style={styles.tabListContainer}>
      <View style={styles.innerContainer}>
        <Text style={styles.brandText}>CampusStore</Text>
        <View style={styles.tabRow}>{props.children}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  slot: {
    flex: 1,
  },
  tabListContainer: {
    width: '100%',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    backgroundColor: CampusColors.surface,
    borderTopWidth: 1,
    borderTopColor: CampusColors.border,
  },
  innerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: 800,
    width: '100%',
    alignSelf: 'center',
  },
  brandText: {
    fontSize: 14,
    fontWeight: '700',
    color: CampusColors.primary,
  },
  tabRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  tabButton: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: 20,
    backgroundColor: CampusColors.surfaceSoft,
  },
  tabButtonActive: {
    backgroundColor: CampusColors.primary,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: CampusColors.primary,
  },
  tabTextActive: {
    color: CampusColors.white,
  },
});
