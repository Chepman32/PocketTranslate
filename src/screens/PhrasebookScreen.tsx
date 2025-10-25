import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { usePhrasebookStore } from '@stores/usePhrasebookStore';
import { Card } from '@components/Card';
import { Button } from '@components/Button';
import { spacing, borderRadius } from '@theme/spacing';
import { typography } from '@theme/typography';
import type { Phrase } from '@types/index';

export default function PhrasebookScreen() {
  const { colors } = useTheme();
  const { phrases, categories, selectedCategory, setSelectedCategory } = usePhrasebookStore();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPhrases = phrases.filter(phrase => {
    const matchesCategory = !selectedCategory || phrase.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      phrase.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      phrase.translation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const renderPhrase = ({ item }: { item: Phrase }) => (
    <Card style={styles.phraseCard} onPress={() => {}}>
      <View style={styles.phraseContent}>
        <View style={styles.phraseTexts}>
          <Text style={[styles.phraseText, { color: colors.text }]}>
            {item.text}
          </Text>
          <Text style={[styles.phraseTranslation, { color: colors.textSecondary }]}>
            {item.translation}
          </Text>
        </View>
        <View style={styles.phraseActions}>
          {item.isPro && (
            <View style={[styles.proBadge, { backgroundColor: colors.warning }]}>
              <Text style={styles.proText}>PRO</Text>
            </View>
          )}
          <Pressable>
            <Text style={styles.actionIcon}>🔊</Text>
          </Pressable>
        </View>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Phrasebook</Text>
        <Button
          title="Add Phrase"
          onPress={() => {}}
          variant="secondary"
          style={styles.addButton}
        />
      </View>

      {/* Category Filter */}
      <FlatList
        horizontal
        data={[{ name: 'All', id: null }, ...categories.map(c => ({ name: c, id: c }))]}
        keyExtractor={item => item.id || 'all'}
        renderItem={({ item }) => (
          <Pressable
            style={[
              styles.categoryChip,
              {
                backgroundColor:
                  selectedCategory === item.id ? colors.primary : colors.surface,
              },
            ]}
            onPress={() => setSelectedCategory(item.id)}>
            <Text
              style={[
                styles.categoryText,
                {
                  color: selectedCategory === item.id ? 'white' : colors.text,
                },
              ]}>
              {item.name}
            </Text>
          </Pressable>
        )}
        contentContainerStyle={styles.categoriesList}
        showsHorizontalScrollIndicator={false}
      />

      {/* Phrases List */}
      <FlatList
        data={filteredPhrases}
        keyExtractor={item => item.id}
        renderItem={renderPhrase}
        contentContainerStyle={styles.phrasesList}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No phrases found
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
  addButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 36,
  },
  categoriesList: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  categoryChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.round,
    marginRight: spacing.sm,
  },
  categoryText: {
    ...typography.callout,
  },
  phrasesList: {
    padding: spacing.lg,
  },
  phraseCard: {
    marginBottom: spacing.sm,
  },
  phraseContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  phraseTexts: {
    flex: 1,
  },
  phraseText: {
    ...typography.headline,
    marginBottom: spacing.xs,
  },
  phraseTranslation: {
    ...typography.body,
  },
  phraseActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  proBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  proText: {
    ...typography.caption2,
    color: 'white',
    fontWeight: '700',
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
