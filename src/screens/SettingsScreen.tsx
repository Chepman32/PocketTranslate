import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { useSettingsStore } from '@stores/useSettingsStore';
import { useIAPStore } from '@stores/useIAPStore';
import { Card } from '@components/Card';
import { Button } from '@components/Button';
import { spacing, borderRadius } from '@theme/spacing';
import { typography } from '@theme/typography';

export default function SettingsScreen() {
  const { colors } = useTheme();
  const settings = useSettingsStore();
  const { isPro, products, purchaseProduct } = useIAPStore();

  const settingsSections = [
    {
      title: 'Appearance',
      items: [
        {
          label: 'Theme',
          value: settings.theme,
          type: 'select' as const,
          options: ['light', 'dark', 'auto'],
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Translation',
      items: [
        {
          label: 'Default Source Language',
          value: settings.defaultSourceLang,
          type: 'select' as const,
          onPress: () => {},
        },
        {
          label: 'Default Target Language',
          value: settings.defaultTargetLang,
          type: 'select' as const,
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Text-to-Speech',
      items: [
        {
          label: 'Enable TTS',
          value: settings.ttsEnabled,
          type: 'toggle' as const,
          onToggle: (value: boolean) => settings.updateSettings({ ttsEnabled: value }),
        },
        {
          label: 'Speech Rate',
          value: `${settings.ttsRate}x`,
          type: 'slider' as const,
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          label: 'Enable Notifications',
          value: settings.notificationsEnabled,
          type: 'toggle' as const,
          onToggle: (value: boolean) => settings.updateSettings({ notificationsEnabled: value }),
        },
        {
          label: 'Enable Haptics',
          value: settings.hapticsEnabled,
          type: 'toggle' as const,
          onToggle: (value: boolean) => settings.updateSettings({ hapticsEnabled: value }),
        },
      ],
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Pro Status / Upgrade */}
        {!isPro && (
          <Card style={[styles.proCard, { backgroundColor: colors.primary }]} elevated>
            <Text style={styles.proTitle}>Upgrade to Pro</Text>
            <Text style={styles.proDescription}>
              Unlock all language packs, unlimited custom phrases, and more
            </Text>
            <View style={styles.productsContainer}>
              {products.map(product => (
                <Button
                  key={product.id}
                  title={`${product.title} - ${product.price}`}
                  onPress={() => purchaseProduct(product.id)}
                  variant="secondary"
                  style={styles.purchaseButton}
                />
              ))}
            </View>
          </Card>
        )}

        {isPro && (
          <Card style={[styles.proCard, { backgroundColor: colors.success }]}>
            <Text style={styles.proTitle}>✓ Pro Active</Text>
            <Text style={styles.proDescription}>
              Thank you for supporting PocketTranslate!
            </Text>
          </Card>
        )}

        {/* Settings Sections */}
        {settingsSections.map(section => (
          <View key={section.title} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
              {section.title}
            </Text>
            <Card>
              {section.items.map((item, index) => (
                <View key={item.label}>
                  {index > 0 && (
                    <View style={[styles.separator, { backgroundColor: colors.border }]} />
                  )}
                  <Pressable
                    style={styles.settingRow}
                    onPress={item.type === 'select' ? item.onPress : undefined}>
                    <Text style={[styles.settingLabel, { color: colors.text }]}>
                      {item.label}
                    </Text>
                    {item.type === 'toggle' && 'onToggle' in item && (
                      <Switch
                        value={item.value as boolean}
                        onValueChange={item.onToggle}
                        trackColor={{ false: colors.surfaceSecondary, true: colors.primary }}
                      />
                    )}
                    {item.type === 'select' && (
                      <View style={styles.settingValue}>
                        <Text style={[styles.valueText, { color: colors.textSecondary }]}>
                          {item.value}
                        </Text>
                        <Text style={[styles.chevron, { color: colors.textTertiary }]}>
                          ›
                        </Text>
                      </View>
                    )}
                    {item.type === 'slider' && (
                      <Text style={[styles.valueText, { color: colors.textSecondary }]}>
                        {item.value}
                      </Text>
                    )}
                  </Pressable>
                </View>
              ))}
            </Card>
          </View>
        ))}

        {/* About Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
            About
          </Text>
          <Card>
            <Pressable style={styles.settingRow}>
              <Text style={[styles.settingLabel, { color: colors.text }]}>
                Version
              </Text>
              <Text style={[styles.valueText, { color: colors.textSecondary }]}>
                1.0.0
              </Text>
            </Pressable>
            <View style={[styles.separator, { backgroundColor: colors.border }]} />
            <Pressable style={styles.settingRow}>
              <Text style={[styles.settingLabel, { color: colors.text }]}>
                Privacy Policy
              </Text>
              <Text style={[styles.chevron, { color: colors.textTertiary }]}>
                ›
              </Text>
            </Pressable>
            <View style={[styles.separator, { backgroundColor: colors.border }]} />
            <Pressable style={styles.settingRow}>
              <Text style={[styles.settingLabel, { color: colors.text }]}>
                Terms of Service
              </Text>
              <Text style={[styles.chevron, { color: colors.textTertiary }]}>
                ›
              </Text>
            </Pressable>
          </Card>
        </View>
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
    padding: spacing.lg,
  },
  proCard: {
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  proTitle: {
    ...typography.title2,
    color: 'white',
    marginBottom: spacing.sm,
  },
  proDescription: {
    ...typography.body,
    color: 'white',
    opacity: 0.9,
    marginBottom: spacing.md,
  },
  productsContainer: {
    gap: spacing.sm,
  },
  purchaseButton: {
    backgroundColor: 'white',
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.subheadline,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  settingLabel: {
    ...typography.body,
    flex: 1,
  },
  settingValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  valueText: {
    ...typography.callout,
  },
  chevron: {
    ...typography.title2,
    fontWeight: '300',
  },
  separator: {
    height: 1,
    marginLeft: spacing.md,
  },
});
