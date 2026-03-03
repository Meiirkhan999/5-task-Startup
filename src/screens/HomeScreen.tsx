import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootTabParamList } from '../navigation/BottomTabs';
import { colors, radius, spacing, typography } from '../theme';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../i18n/translations';
import StatCard from '../components/StatCard';
import GradientButton from '../components/GradientButton';
import Chip from '../components/Chip';

type Props = NativeStackScreenProps<RootTabParamList, 'Home'>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { language, setLanguage } = useLanguage();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>{t(language, 'homeTitle')}</Text>
          <Text style={styles.subtitle}>{t(language, 'homeSubtitle')}</Text>
        </View>
        <View style={styles.languageBox}>
          <Text style={styles.langLabel}>{t(language, 'language')}</Text>
          <View style={styles.langRow}>
            <Chip label="KK" active={language === 'kk'} onPress={() => setLanguage('kk')} />
            <Chip label="RU" active={language === 'ru'} onPress={() => setLanguage('ru')} />
            <Chip label="EN" active={language === 'en'} onPress={() => setLanguage('en')} />
          </View>
        </View>
      </View>

      <View style={styles.statsRow}>
        <StatCard label={t(language, 'blocked')} value="847" variant="primary" />
        <StatCard label={t(language, 'threats')} value="23" variant="warning" />
        <StatCard label={t(language, 'checked')} value="1.2K" variant="danger" />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t(language, 'quickActions')}</Text>
        <GradientButton
          label={t(language, 'checkNow')}
          onPress={() => navigation.navigate('Check')}
          style={styles.button}
        />
        <GradientButton
          label={t(language, 'reportScam')}
          onPress={() => navigation.navigate('Report')}
          gradient="warning"
          style={styles.button}
        />
      </View>

      <View style={styles.section}>
        <View style={styles.shieldRow}>
          <View style={styles.shieldIcon}>
            <Ionicons name="shield" color={colors.accentGreen} size={24} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>{t(language, 'enableShield')}</Text>
            <Text style={styles.sectionSubtitle}>
              24/7 real-time мониторинг (mock) және фондық фильтрлер.
            </Text>
          </View>
          <TouchableOpacity activeOpacity={0.7} style={styles.switchMock}>
            <View style={styles.switchThumb} />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background
  },
  content: {
    padding: spacing.lg
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.lg,
    marginBottom: spacing.xl
  },
  title: {
    ...typography.title,
    color: colors.textPrimary
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.sm,
    maxWidth: 220
  },
  languageBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border
  },
  langLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.sm
  },
  langRow: {
    flexDirection: 'row',
    gap: spacing.xs
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: spacing.xl
  },
  section: {
    marginBottom: spacing.xl
  },
  sectionTitle: {
    ...typography.subtitle,
    color: colors.textPrimary,
    marginBottom: spacing.md
  },
  sectionSubtitle: {
    ...typography.caption,
    color: colors.textSecondary
  },
  button: {
    marginBottom: spacing.md
  },
  shieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border
  },
  shieldIcon: {
    width: 40,
    height: 40,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.accentGreen + '66',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceAlt
  },
  switchMock: {
    width: 44,
    height: 26,
    borderRadius: 999,
    backgroundColor: colors.accentGreen + '55',
    padding: 3,
    justifyContent: 'center'
  },
  switchThumb: {
    width: 20,
    height: 20,
    borderRadius: 999,
    backgroundColor: colors.surface
  }
});

export default HomeScreen;

