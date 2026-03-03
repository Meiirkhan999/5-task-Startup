import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients, radius, spacing, typography } from '../theme';

type Props = {
  label: string;
  value: string;
  variant: 'primary' | 'warning' | 'danger';
};

const variantGradient: Record<Props['variant'], keyof typeof gradients> = {
  primary: 'primary',
  warning: 'warning',
  danger: 'danger'
};

const StatCard: React.FC<Props> = ({ label, value, variant }) => {
  return (
    <LinearGradient colors={gradients[variantGradient[variant]]} style={styles.container}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: spacing.xs,
    padding: spacing.lg,
    borderRadius: radius.lg
  },
  value: {
    ...typography.title,
    color: colors.surface
  },
  label: {
    ...typography.caption,
    color: colors.surface,
    marginTop: spacing.sm
  }
});

export default StatCard;

