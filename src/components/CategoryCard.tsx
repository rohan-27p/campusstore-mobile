import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { CampusColors, Spacing } from '@/constants/theme';
import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export function CategoryCard({ category, onPress }: CategoryCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  // build short initials for the fallback tile when network images cannot load
  const fallbackCode = category.name.slice(0, 2).toUpperCase();

  return (
    <Pressable
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      {imageFailed ? (
        <View
          style={styles.fallbackBox}
          accessible
          accessibilityLabel={`${category.name} image unavailable`}>
          <Text style={styles.fallbackCode}>{fallbackCode}</Text>
          <Text style={styles.fallbackHint}>Campus Aisle</Text>
        </View>
      ) : (
        <Image
          source={{ uri: category.image }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={category.name}
          onError={() => setImageFailed(true)}
        />
      )}

      <View style={styles.cardBody}>
        <Text style={styles.name} numberOfLines={2}>
          {category.name}
        </Text>
        <Text style={styles.actionText}>Browse aisle</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: CampusColors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CampusColors.border,
    overflow: 'hidden',
  },
  cardPressed: {
    opacity: 0.85,
    borderColor: CampusColors.primary,
  },
  image: {
    width: '100%',
    height: 112,
    backgroundColor: CampusColors.surfaceSoft,
  },
  fallbackBox: {
    width: '100%',
    height: 112,
    backgroundColor: CampusColors.surfaceSoft,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  fallbackCode: {
    fontSize: 22,
    fontWeight: '800',
    color: CampusColors.primary,
  },
  fallbackHint: {
    fontSize: 11,
    fontWeight: '600',
    color: CampusColors.textMuted,
  },
  cardBody: {
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: CampusColors.textPrimary,
    minHeight: 38,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    color: CampusColors.primary,
  },
});
