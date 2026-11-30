import { NativeTabs } from 'expo-router/native-tabs';

import { CampusColors } from '@/constants/theme';

export default function AppTabs() {
  return (
    <NativeTabs
      backgroundColor={CampusColors.surface}
      indicatorColor={CampusColors.primarySoft}
      iconColor={{
        default: CampusColors.textMuted,
        selected: CampusColors.primary,
      }}
      labelStyle={{
        default: { color: CampusColors.textMuted },
        selected: { color: CampusColors.primary, fontWeight: '600' },
      }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
