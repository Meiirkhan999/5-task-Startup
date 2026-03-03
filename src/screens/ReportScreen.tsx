import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../theme';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../i18n/translations';
import Chip from '../components/Chip';
import GradientButton from '../components/GradientButton';

const types = ['phone', 'link', 'sms'] as const;
const categories = ['fraud', 'phishing', 'spam'] as const;

const ReportScreen: React.FC = () => {
  const { language } = useLanguage();
  const [selectedType, setSelectedType] = useState<(typeof types)[number]>('phone');
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>('fraud');
  const [description, setDescription] = useState('');

  const onSend = () => {
    // Mock only
    setDescription('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t(language, 'reportTitle')}</Text>
      <Text style={styles.subtitle}>{t(language, 'reportSubtitle')}</Text>

      <View style={styles.section}>
        <Text style={styles.label}>{t(language, 'type')}</Text>
        <View style={styles.row}>
          <Chip
            label={t(language, 'phone')}
            active={selectedType === 'phone'}
            onPress={() => setSelectedType('phone')}
          />
          <Chip
            label={t(language, 'link')}
            active={selectedType === 'link'}
            onPress={() => setSelectedType('link')}
          />
          <Chip
            label={t(language, 'sms')}
            active={selectedType === 'sms'}
            onPress={() => setSelectedType('sms')}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>{t(language, 'category')}</Text>
        <View style={styles.row}>
          <Chip
            label={language === 'ru' ? 'Мошенничество' : language === 'kk' ? 'Алаяқтық' : 'Fraud'}
            active={selectedCategory === 'fraud'}
            onPress={() => setSelectedCategory('fraud')}
          />
          <Chip
            label={language === 'ru' ? 'Фишинг' : language === 'kk' ? 'Фишинг' : 'Phishing'}
            active={selectedCategory === 'phishing'}
            onPress={() => setSelectedCategory('phishing')}
          />
          <Chip
            label={language === 'ru' ? 'Спам' : language === 'kk' ? 'Спам' : 'Spam'}
            active={selectedCategory === 'spam'}
            onPress={() => setSelectedCategory('spam')}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>{t(language, 'description')}</Text>
        <View style={styles.inputBox}>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder={t(language, 'description')}
            placeholderTextColor={colors.textSecondary}
            style={styles.input}
            multiline
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>{t(language, 'evidence')}</Text>
        <TouchableOpacity style={styles.attachment}>
          <Ionicons name="attach" size={18} color={colors.textSecondary} />
          <Text style={styles.attachmentText}>{t(language, 'attachMock')}</Text>
        </TouchableOpacity>
      </View>

      <GradientButton label={t(language, 'send')} onPress={onSend} />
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
  section: {
    marginBottom: spacing.lg
  },
  label: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.sm
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm
  },
  inputBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  input: {
    ...typography.body,
    color: colors.textPrimary,
    minHeight: 80
  },
  attachment: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm
  },
  attachmentText: {
    ...typography.body,
    color: colors.textSecondary
  }
});

export default ReportScreen;

