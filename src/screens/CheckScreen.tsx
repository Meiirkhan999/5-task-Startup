import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../i18n/translations';
import Chip from '../components/Chip';
import GradientButton from '../components/GradientButton';

type CheckType = 'link' | 'phone' | 'sms';
type RiskLevel = 'safe' | 'suspicious' | 'danger';

const simulateRisk = (type: CheckType, value: string): RiskLevel => {
  const lower = value.toLowerCase();
  if (lower.includes('bank') || lower.includes('құпия сөз') || lower.includes('пароль')) {
    return 'danger';
  }
  if (lower.includes('promo') || lower.includes('free') || lower.includes('акция')) {
    return 'suspicious';
  }
  if (type === 'phone' && (lower.startsWith('+7701') || lower.startsWith('+7702'))) {
    return 'danger';
  }
  return Math.random() > 0.7 ? 'suspicious' : 'safe';
};

const CheckScreen: React.FC = () => {
  const { language } = useLanguage();
  const [type, setType] = useState<CheckType>('link');
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [risk, setRisk] = useState<RiskLevel | null>(null);

  const placeholder = useMemo(() => {
    if (type === 'link') return t(language, 'enterLink');
    if (type === 'phone') return t(language, 'enterPhone');
    return t(language, 'enterSms');
  }, [language, type]);

  const resultText = useMemo(() => {
    if (!risk) return '';
    if (risk === 'safe') return t(language, 'resultSafe');
    if (risk === 'suspicious') return t(language, 'resultSuspicious');
    return t(language, 'resultDanger');
  }, [language, risk]);

  const onCheck = () => {
    if (!value.trim()) return;
    setLoading(true);
    setRisk(null);
    setTimeout(() => {
      const r = simulateRisk(type, value);
      setRisk(r);
      setLoading(false);
    }, 2000);
  };

  const badgeStyles = useMemo(() => {
    if (!risk) return null;
    if (risk === 'safe')
      return { bg: colors.accentGreen + '22', border: colors.accentGreen, text: colors.accentGreen };
    if (risk === 'suspicious')
      return { bg: colors.warning + '22', border: colors.warning, text: colors.warning };
    return { bg: colors.accentRed + '22', border: colors.accentRed, text: colors.accentRed };
  }, [risk]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t(language, 'checkTitle')}</Text>
      <Text style={styles.subtitle}>{t(language, 'checkSubtitle')}</Text>

      <View style={styles.chipRow}>
        <Chip label={t(language, 'link')} active={type === 'link'} onPress={() => setType('link')} />
        <Chip
          label={t(language, 'phone')}
          active={type === 'phone'}
          onPress={() => setType('phone')}
        />
        <Chip label={t(language, 'sms')} active={type === 'sms'} onPress={() => setType('sms')} />
      </View>

      <View style={styles.inputBox}>
        <TextInput
          value={value}
          onChangeText={setValue}
          placeholder={placeholder}
          placeholderTextColor={colors.textSecondary}
          style={styles.input}
          multiline={type === 'sms'}
        />
      </View>

      <GradientButton label={loading ? t(language, 'loading') : t(language, 'check')} onPress={onCheck} />

      <View style={styles.resultBox}>
        {loading && (
          <View style={styles.loadingRow}>
            <ActivityIndicator color={colors.accentBlue} />
            <Text style={styles.loadingText}>{t(language, 'loading')}</Text>
          </View>
        )}

        {!loading && risk && badgeStyles && (
          <>
            <View
              style={[
                styles.badge,
                { backgroundColor: badgeStyles.bg, borderColor: badgeStyles.border }
              ]}
            >
              <View
                style={[
                  styles.dot,
                  { backgroundColor: badgeStyles.text }
                ]}
              />
              <Text style={[styles.badgeText, { color: badgeStyles.text }]}>
                {risk === 'safe'
                  ? t(language, 'safe')
                  : risk === 'suspicious'
                  ? t(language, 'suspicious')
                  : t(language, 'danger')}
              </Text>
            </View>
            <Text style={styles.resultText}>{resultText}</Text>
          </>
        )}

        {!loading && !risk && (
          <Text style={styles.hint}>
            {type === 'link' ? 'https://example.com' : type === 'phone' ? '+7701...' : 'SMS текст...'}
          </Text>
        )}
      </View>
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
  chipRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md
  },
  inputBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.lg
  },
  input: {
    ...typography.body,
    color: colors.textPrimary,
    minHeight: 48
  },
  resultBox: {
    marginTop: spacing.xl,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm
  },
  loadingText: {
    ...typography.body,
    color: colors.textSecondary
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.xl,
    borderWidth: 1,
    marginBottom: spacing.sm
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    marginRight: spacing.sm
  },
  badgeText: {
    ...typography.caption,
    textTransform: 'uppercase'
  },
  resultText: {
    ...typography.body,
    color: colors.textPrimary
  },
  hint: {
    ...typography.caption,
    color: colors.textSecondary
  }
});

export default CheckScreen;

