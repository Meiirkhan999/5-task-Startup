import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../i18n/translations';
import PremiumCard from '../components/PremiumCard';

const SettingsScreen: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [notifications, setNotifications] = useState(true);
  const [autoProtection, setAutoProtection] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t(language, 'settingsTitle')}</Text>
      <Text style={styles.subtitle}>{t(language, 'settingsSubtitle')}</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>{t(language, 'language')}</Text>
        <View style={styles.langRow}>
          <TouchableOpacity onPress={() => setLanguage('kk')}>
            <Text style={[styles.langOption, language === 'kk' && styles.langActive]}>
              {t(language, 'kk')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setLanguage('ru')}>
            <Text style={[styles.langOption, language === 'ru' && styles.langActive]}>
              {t(language, 'ru')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setLanguage('en')}>
            <Text style={[styles.langOption, language === 'en' && styles.langActive]}>
              {t(language, 'en')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <View>
            <Text style={styles.cardTitle}>{t(language, 'notifications')}</Text>
            <Text style={styles.cardSubtitle}>Push & in-app alerts (mock)</Text>
          </View>
          <Switch value={notifications} onValueChange={setNotifications} />
        </View>
        <View style={[styles.row, { marginTop: spacing.md }]}>
          <View>
            <Text style={styles.cardTitle}>{t(language, 'autoProtection')}</Text>
            <Text style={styles.cardSubtitle}>Background filtering (mock)</Text>
          </View>
          <Switch value={autoProtection} onValueChange={setAutoProtection} />
        </View>
      </View>

      <PremiumCard />

      <TouchableOpacity style={styles.logout}>
        <Text style={styles.logoutText}>{t(language, 'logout')}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
    marginBottom: spacing.sm
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.lg
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg
  },
  cardTitle: {
    ...typography.subtitle,
    color: colors.textPrimary,
    marginBottom: spacing.sm
  },
  cardSubtitle: {
    ...typography.caption,
    color: colors.textSecondary
  },
  langRow: {
    flexDirection: 'row',
    gap: spacing.md
  },
  langOption: {
    ...typography.body,
    color: colors.textSecondary
  },
  langActive: {
    color: colors.accentBlue,
    fontWeight: '600'
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  logout: {
    marginTop: spacing.xl,
    alignSelf: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border
  },
  logoutText: {
    ...typography.body,
    color: colors.textSecondary
  }
});

export default SettingsScreen;

