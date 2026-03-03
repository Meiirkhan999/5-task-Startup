import React from 'react';
import { Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type Props = {
  label: string;
  active?: boolean;
  style?: ViewStyle;
  onPress?: () => void;
};

const Chip: React.FC<Props> = ({ label, active, style, onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.container,
        active && styles.active,
        style
      ]}
    >
      <Text style={[styles.label, active && styles.labelActive]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.xl,
    backgroundColor: colors.chipBg,
    borderWidth: 1,
    borderColor: colors.border
  },
  active: {
    backgroundColor: colors.accentBlue + '22',
    borderColor: colors.accentBlue
  },
  label: {
    ...typography.caption,
    color: colors.textSecondary
  },
  labelActive: {
    color: colors.textPrimary
  }
});

export default Chip;

