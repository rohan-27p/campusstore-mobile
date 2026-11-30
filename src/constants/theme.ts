import { Platform } from 'react-native';

export const CampusColors = {
  background: '#F4F7FC',
  surface: '#FFFFFF',
  surfaceSoft: '#EFF6FF',
  primary: '#1D4ED8',
  primaryDark: '#1E3A8A',
  primarySoft: '#DBEAFE',
  border: '#D6E2F5',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  white: '#FFFFFF',
  errorSurface: '#FEF2F2',
  errorBorder: '#FECACA',
  errorText: '#B91C1C',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 84 }) ?? 0;
