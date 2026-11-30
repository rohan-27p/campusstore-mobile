import { useState } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { CampusColors, Spacing } from '@/constants/theme';
import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
  style?: StyleProp<ViewStyle>;
};

export function ProductCard({ product, onAdd, style }: ProductCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const fallbackCode = product.name.slice(0, 2).toUpperCase();

  return (
    <View style={[styles.card, style]}>
      {imageFailed ? (
        <View
          style={styles.fallbackBox}
          accessible
          accessibilityLabel={`${product.name} image unavailable`}>
          <Text style={styles.fallbackCode}>{fallbackCode}</Text>
          <Text style={styles.fallbackHint}>Campus Item</Text>
        </View>
      ) : (
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={product.name}
          onError={() => setImageFailed(true)}
        />
      )}

      <View style={styles.body}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity}>{product.quantity}</Text>

        <View style={styles.footerRow}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            onPress={() => onAdd(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.addButtonPressed,
            ]}>
            <Text style={styles.addButtonText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: CampusColors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: CampusColors.border,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 124,
    backgroundColor: CampusColors.surfaceSoft,
  },
  fallbackBox: {
    width: '100%',
    height: 124,
    backgroundColor: CampusColors.surfaceSoft,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  fallbackCode: {
    fontSize: 20,
    fontWeight: '800',
    color: CampusColors.primary,
  },
  fallbackHint: {
    fontSize: 11,
    fontWeight: '600',
    color: CampusColors.textMuted,
  },
  body: {
    padding: Spacing.md,
    gap: Spacing.xs,
    flex: 1,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: CampusColors.textPrimary,
    minHeight: 38,
  },
  quantity: {
    fontSize: 12,
    color: CampusColors.textMuted,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.sm,
    gap: Spacing.sm,
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    color: CampusColors.primaryDark,
  },
  addButton: {
    backgroundColor: CampusColors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: 10,
  },
  addButtonPressed: {
    opacity: 0.82,
  },
  addButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: CampusColors.white,
    letterSpacing: 0.4,
  },
});
