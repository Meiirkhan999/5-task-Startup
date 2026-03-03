import React from 'react';
import { Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients, radius, spacing, typography } from '../theme';

type Props = {
  label: string;
  onPress: () => void;
  gradient?: keyof typeof gradients;
  style?: ViewStyle;
};

const GradientButton: React.FC<Props> = ({ label, onPress, gradient = 'primary', style }) => {
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={style}>
      <LinearGradient colors={gradients[gradient]} style={styles.container}>
        <Text style={styles.label}>{label}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.md,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center'
  },
  label: {
    ...typography.subtitle,
    color: colors.surface,
    letterSpacing: 0.5
  }
});

export default GradientButton;

