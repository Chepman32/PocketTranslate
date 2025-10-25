import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { usePacksStore } from '@stores/usePacksStore';
import { Card } from '@components/Card';
import { Button } from '@components/Button';
import { spacing, borderRadius } from '@theme/spacing';
import { typography } from '@theme/typography';
import { formatFileSize } from '@utils/format';
import type { Pack } from '@types/index';

export default function PacksScreen() {
  const { colors } = useTheme();
  const { packs, downloadPack, installPack, removePack, downloadingPacks } = usePacksStore();

  const renderPack = ({ item }: { item: Pack }) => {
    const isDownloading = downloadingPacks.has(item.id);

    return (
      <Card style={styles.packCard}>
        <View style={styles.packHeader}>
          <View style={styles.packInfo}>
            <View style={styles.packTitleRow}>
              <Text style={[styles.packName, { color: colors.text }]}>
                {item.name}
              </Text>
              {item.isPro && (
                <View style={[styles.proBadge, { backgroundColor: colors.warning }]}>
                  <Text style={styles.proText}>PRO</Text>
                </View>
              )}
            </View>
            <Text style={[styles.packLanguages, { color: colors.textSecondary }]}>
              {item.sourceLang.toUpperCase()} → {item.targetLang.toUpperCase()}
            </Text>
            <Text style={[styles.packSize, { color: colors.textTertiary }]}>
              {formatFileSize(item.size)} • v{item.version}
            </Text>
          </View>
        </View>

        <View style={styles.packActions}>
          {!item.isDownloaded && (
            <Button
              title={isDownloading ? 'Downloading...' : 'Download'}
              onPress={() => downloadPack(item.id)}
              loading={isDownloading}
              disabled={isDownloading}
              style={styles.actionButton}
            />
          )}
          {item.isDownloaded && !item.isInstalled && (
            <Button
              title="Install"
              onPress={() => installPack(item.id)}
              style={styles.actionButton}
            />
          )}
          {item.isInstalled && (
            <View style={styles.installedContainer}>
              <View style={[styles.installedBadge, { backgroundColor: colors.success }]}>
                <Text style={styles.installedText}>✓ Installed</Text>
              </View>
              <Button
                title="Remove"
                onPress={() => removePack(item.id)}
                variant="outline"
                style={styles.removeButton}
              />
            </View>
          )}
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Translation Packs</Text>
      </View>

      <View style={[styles.infoCard, { backgroundColor: colors.surface }]}>
        <Text style={[styles.infoText, { color: colors.textSecondary }]}>
          Download language packs to translate offline
        </Text>
      </View>

      <FlatList
        data={packs}
        keyExtractor={item => item.id}
        renderItem={renderPack}
        contentContainerStyle={styles.packsList}
      />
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
  infoCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
  infoText: {
    ...typography.callout,
    textAlign: 'center',
  },
  packsList: {
    padding: spacing.lg,
  },
  packCard: {
    marginBottom: spacing.md,
  },
  packHeader: {
    marginBottom: spacing.md,
  },
  packInfo: {
    flex: 1,
  },
  packTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  packName: {
    ...typography.headline,
    flex: 1,
  },
  proBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    marginLeft: spacing.sm,
  },
  proText: {
    ...typography.caption2,
    color: 'white',
    fontWeight: '700',
  },
  packLanguages: {
    ...typography.callout,
    marginBottom: spacing.xs,
  },
  packSize: {
    ...typography.footnote,
  },
  packActions: {
    flexDirection: 'row',
  },
  actionButton: {
    flex: 1,
  },
  installedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  installedBadge: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  installedText: {
    ...typography.headline,
    color: 'white',
  },
  removeButton: {
    flex: 0.5,
  },
});
