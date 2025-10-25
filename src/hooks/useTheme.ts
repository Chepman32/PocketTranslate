import { useColorScheme } from 'react-native';
import { colors, type ColorScheme } from '@theme/colors';
import { useSettingsStore } from '@stores/useSettingsStore';

export const useTheme = () => {
  const systemColorScheme = useColorScheme() as ColorScheme;
  const { theme: themeSetting } = useSettingsStore();

  const activeScheme: ColorScheme =
    themeSetting === 'auto'
      ? systemColorScheme || 'light'
      : (themeSetting as ColorScheme);

  return {
    colors: colors[activeScheme],
    colorScheme: activeScheme,
    isDark: activeScheme === 'dark',
  };
};
