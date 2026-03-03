import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../i18n/translations';
import Chip from '../components/Chip';

type Risk = 'safe' | 'danger';

type HistoryItem = {
  id: string;
  type: 'phone' | 'link' | 'sms';
  value: string;
  risk: Risk;
  date: string;
};

const MOCK_HISTORY: HistoryItem[] = [
  { id: '1', type: 'phone', value: '+77011234567', risk: 'danger', date: 'Бүгін 10:21' },
  { id: '2', type: 'link', value: 'http://bank-security.kz/login', risk: 'danger', date: 'Бүгін 09:05' },
  { id: '3', type: 'sms', value: 'Сіз 1 000 000₸ ұттыңыз!', risk: 'danger', date: 'Кеше 18:12' },
  { id: '4', type: 'phone', value: '+77475556677', risk: 'safe', date: 'Кеше 15:33' },
  { id: '5', type: 'link', value: 'https://egov.kz', risk: 'safe', date: '01.03 12:47' },
  { id: '6', type: 'sms', value: 'Kaspi Gold-қа 5000₸ түсті', risk: 'safe', date: '01.03 09:55' }
];

const HistoryScreen: React.FC = () => {
  const { language } = useLanguage();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'safe' | 'danger'>('all');

  const filtered = useMemo(
    () =>
      MOCK_HISTORY.filter((item) => {
        if (filter !== 'all' && item.risk !== filter) return false;
        if (!search.trim()) return true;
        return item.value.toLowerCase().includes(search.toLowerCase());
      }),
    [search, filter]
  );

  const clear = () => {
    setSearch('');
    setFilter('all');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t(language, 'historyTitle')}</Text>
      <Text style={styles.subtitle}>{t(language, 'historySubtitle')}</Text>

      <View style={styles.searchBox}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder={t(language, 'search')}
          placeholderTextColor={colors.textSecondary}
          style={styles.input}
        />
      </View>

      <View style={styles.filtersRow}>
        <Chip
          label={t(language, 'filterAll')}
          active={filter === 'all'}
          onPress={() => setFilter('all')}
        />
        <Chip
          label={t(language, 'filterSafe')}
          active={filter === 'safe'}
          onPress={() => setFilter('safe')}
        />
        <Chip
          label={t(language, 'filterDanger')}
          active={filter === 'danger'}
          onPress={() => setFilter('danger')}
        />
        <Chip label={t(language, 'clear')} onPress={clear} />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        style={{ marginTop: spacing.md }}
        contentContainerStyle={{ paddingBottom: spacing.xl }}
        ListEmptyComponent={
          <Text style={styles.empty}>{t(language, 'noResults')}</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View style={{ flex: 1 }}>
              <Text style={styles.value}>{item.value}</Text>
              <Text style={styles.meta}>{item.date}</Text>
            </View>
            <View
              style={[
                styles.status,
                item.risk === 'safe'
                  ? { borderColor: colors.accentGreen, backgroundColor: colors.accentGreen + '22' }
                  : { borderColor: colors.accentRed, backgroundColor: colors.accentRed + '22' }
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  { color: item.risk === 'safe' ? colors.accentGreen : colors.accentRed }
                ]}
              >
                {item.risk === 'safe' ? t(language, 'safe') : t(language, 'danger')}
              </Text>
            </View>
          </View>
        )}
      />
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
  searchBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  input: {
    ...typography.body,
    color: colors.textPrimary
  },
  filtersRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border
  },
  value: {
    ...typography.body,
    color: colors.textPrimary
  },
  meta: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs
  },
  status: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.xl,
    borderWidth: 1
  },
  statusText: {
    ...typography.caption,
    textTransform: 'uppercase'
  },
  empty: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xl,
    textAlign: 'center'
  }
});

export default HistoryScreen;

