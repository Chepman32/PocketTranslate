import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { useHistoryStore } from '@stores/useHistoryStore';
import { Card } from '@components/Card';
import { Button } from '@components/Button';
import { spacing, borderRadius } from '@theme/spacing';
import { typography } from '@theme/typography';
import { formatDate } from '@utils/format';
import { getLanguageName } from '@utils/languages';
import type { Translation } from '@types/index';

export default function HistoryScreen() {
  const { colors } = useTheme();
  const { translations, removeTranslation, toggleFavorite, clearHistory } = useHistoryStore();
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  const displayedTranslations = showOnlyFavorites
    ? translations.filter(t => t.isFavorite)
    : translations;

  const renderTranslation = ({ item }: { item: Translation }) => (
    <Card style={styles.translationCard}>
      <View style={styles.translationHeader}>
        <Text style={[styles.languagePair, { color: colors.textSecondary }]}>
          {getLanguageName(item.sourceLang)} → {getLanguageName(item.targetLang)}
        </Text>
        <Text style={[styles.timestamp, { color: colors.textTertiary }]}>
          {formatDate(item.timestamp)}
        </Text>
      </View>

      <View style={styles.translationContent}>
        <Text style={[styles.sourceText, { color: colors.text }]} numberOfLines={2}>
          {item.sourceText}
        </Text>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <Text style={[styles.targetText, { color: colors.textSecondary }]} numberOfLines={2}>
          {item.targetText}
        </Text>
      </View>

      <View style={styles.translationActions}>
        <Pressable
          style={styles.actionButton}
          onPress={() => toggleFavorite(item.id)}>
          <Text style={styles.actionIcon}>
            {item.isFavorite ? '⭐' : '☆'}
          </Text>
        </Pressable>
        <Pressable style={styles.actionButton}>
          <Text style={styles.actionIcon}>🔊</Text>
        </Pressable>
        <Pressable style={styles.actionButton}>
          <Text style={styles.actionIcon}>📋</Text>
        </Pressable>
        <Pressable
          style={styles.actionButton}
          onPress={() => removeTranslation(item.id)}>
          <Text style={styles.actionIcon}>🗑️</Text>
        </Pressable>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>History</Text>
        {translations.length > 0 && (
          <Button
            title="Clear All"
            onPress={clearHistory}
            variant="outline"
            style={styles.clearButton}
          />
        )}
      </View>

      {translations.length > 0 && (
        <View style={styles.filterContainer}>
          <Pressable
            style={[
              styles.filterButton,
              {
                backgroundColor: !showOnlyFavorites ? colors.primary : colors.surface,
              },
            ]}
            onPress={() => setShowOnlyFavorites(false)}>
            <Text
              style={[
                styles.filterText,
                {
                  color: !showOnlyFavorites ? 'white' : colors.text,
                },
              ]}>
              All ({translations.length})
            </Text>
          </Pressable>
          <Pressable
            style={[
              styles.filterButton,
              {
                backgroundColor: showOnlyFavorites ? colors.primary : colors.surface,
              },
            ]}
            onPress={() => setShowOnlyFavorites(true)}>
            <Text
              style={[
                styles.filterText,
                {
                  color: showOnlyFavorites ? 'white' : colors.text,
                },
              ]}>
              Favorites ({translations.filter(t => t.isFavorite).length})
            </Text>
          </Pressable>
        </View>
      )}

      <FlatList
        data={displayedTranslations}
        keyExtractor={item => item.id}
        renderItem={renderTranslation}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No translation history yet
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    ...typography.largeTitle,
  },
  clearButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 36,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  filterButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  filterText: {
    ...typography.callout,
  },
  list: {
    padding: spacing.lg,
  },
  translationCard: {
    marginBottom: spacing.md,
  },
  translationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  languagePair: {
    ...typography.footnote,
  },
  timestamp: {
    ...typography.caption1,
  },
  translationContent: {
    marginBottom: spacing.md,
  },
  sourceText: {
    ...typography.body,
    marginBottom: spacing.sm,
  },
  divider: {
    height: 1,
    marginVertical: spacing.sm,
  },
  targetText: {
    ...typography.callout,
  },
  translationActions: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: spacing.md,
  },
  actionButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionIcon: {
    fontSize: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxxl,
  },
  emptyText: {
    ...typography.body,
  },
});
