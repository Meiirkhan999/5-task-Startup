import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients, radius, spacing, typography } from '../theme';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../i18n/translations';

const PremiumCard: React.FC = () => {
  const { language } = useLanguage();

  return (
    <LinearGradient colors={gradients.premium} style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="shield-checkmark" color={colors.surface} size={24} />
        <Text style={styles.title}>{t(language, 'premiumTitle')}</Text>
      </View>
      <Text style={styles.description}>{t(language, 'premiumDescription')}</Text>
      <View style={styles.prices}>
        <View style={styles.pricePill}>
          <Text style={styles.priceText}>{t(language, 'premiumMonthly')}</Text>
        </View>
        <View style={[styles.pricePill, styles.outline]}>
          <Text style={[styles.priceText, styles.outlineText]}>
            {t(language, 'premiumYearly')}
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: radius.xl,
    padding: spacing.lg
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm
  },
  title: {
    ...typography.subtitle,
    color: colors.surface
  },
  description: {
    ...typography.caption,
    color: colors.surface,
    opacity: 0.9,
    marginBottom: spacing.md
  },
  prices: {
    flexDirection: 'row',
    gap: spacing.sm
  },
  pricePill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.xl,
    backgroundColor: colors.surface + '33'
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.surface
  },
  priceText: {
    ...typography.caption,
    color: colors.surface
  },
  outlineText: {
    fontWeight: '600'
  }
});

export default PremiumCard;

