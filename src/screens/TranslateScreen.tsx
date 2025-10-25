import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { useTranslateStore } from '@stores/useTranslateStore';
import { useHistoryStore } from '@stores/useHistoryStore';
import { Button } from '@components/Button';
import { TextInput } from '@components/TextInput';
import { Card } from '@components/Card';
import { spacing, borderRadius } from '@theme/spacing';
import { typography } from '@theme/typography';
import { getLanguageName } from '@utils/languages';

export default function TranslateScreen() {
  const { colors } = useTheme();
  const {
    sourceText,
    targetText,
    sourceLang,
    targetLang,
    isTranslating,
    setSourceText,
    swapLanguages,
    translate,
    clear,
  } = useTranslateStore();
  const { addTranslation } = useHistoryStore();

  const handleTranslate = async () => {
    await translate();
    if (sourceText && targetText) {
      addTranslation({
        sourceText,
        targetText,
        sourceLang,
        targetLang,
        isFavorite: false,
      });
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Translate</Text>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled">

        {/* Language Selector */}
        <View style={styles.languageSelector}>
          <Pressable
            style={[styles.languageButton, { backgroundColor: colors.surface }]}
            onPress={() => {}}>
            <Text style={[styles.languageText, { color: colors.text }]}>
              {getLanguageName(sourceLang)}
            </Text>
          </Pressable>

          <Pressable
            style={[styles.swapButton, { backgroundColor: colors.primary }]}
            onPress={swapLanguages}>
            <Text style={styles.swapIcon}>⇄</Text>
          </Pressable>

          <Pressable
            style={[styles.languageButton, { backgroundColor: colors.surface }]}
            onPress={() => {}}>
            <Text style={[styles.languageText, { color: colors.text }]}>
              {getLanguageName(targetLang)}
            </Text>
          </Pressable>
        </View>

        {/* Source Text Input */}
        <Card style={styles.inputCard}>
          <TextInput
            value={sourceText}
            onChangeText={setSourceText}
            placeholder="Enter text to translate..."
            multiline
            numberOfLines={6}
            style={[
              styles.textArea,
              { backgroundColor: 'transparent', borderWidth: 0 },
            ]}
          />
          <View style={styles.inputActions}>
            {sourceText.length > 0 && (
              <Pressable onPress={clear}>
                <Text style={[styles.clearButton, { color: colors.primary }]}>
                  Clear
                </Text>
              </Pressable>
            )}
            <Text style={[styles.charCount, { color: colors.textTertiary }]}>
              {sourceText.length}/500
            </Text>
          </View>
        </Card>

        {/* Translate Button */}
        <Button
          title="Translate"
          onPress={handleTranslate}
          loading={isTranslating}
          disabled={!sourceText.trim() || isTranslating}
          style={styles.translateButton}
        />

        {/* Target Text Output */}
        {targetText && (
          <Animated.View entering={FadeIn} exiting={FadeOut}>
            <Card style={styles.outputCard} elevated>
              <Text style={[styles.outputText, { color: colors.text }]}>
                {targetText}
              </Text>
              <View style={styles.outputActions}>
                <Pressable style={styles.actionButton}>
                  <Text style={styles.actionIcon}>🔊</Text>
                </Pressable>
                <Pressable style={styles.actionButton}>
                  <Text style={styles.actionIcon}>📋</Text>
                </Pressable>
                <Pressable style={styles.actionButton}>
                  <Text style={styles.actionIcon}>⭐</Text>
                </Pressable>
              </View>
            </Card>
          </Animated.View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    ...typography.largeTitle,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.lg,
  },
  languageSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  languageButton: {
    flex: 1,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  languageText: {
    ...typography.headline,
  },
  swapButton: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.round,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: spacing.sm,
  },
  swapIcon: {
    fontSize: 24,
    color: 'white',
  },
  inputCard: {
    marginBottom: spacing.md,
  },
  textArea: {
    minHeight: 150,
    textAlignVertical: 'top',
  },
  inputActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  clearButton: {
    ...typography.callout,
  },
  charCount: {
    ...typography.caption1,
  },
  translateButton: {
    marginBottom: spacing.lg,
  },
  outputCard: {
    marginBottom: spacing.lg,
  },
  outputText: {
    ...typography.body,
    marginBottom: spacing.md,
  },
  outputActions: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: spacing.md,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionIcon: {
    fontSize: 20,
  },
});
