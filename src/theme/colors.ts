export const colors = {
  light: {
    primary: '#007AFF',
    secondary: '#5856D6',
    success: '#34C759',
    warning: '#FF9500',
    error: '#FF3B30',
    info: '#5AC8FA',

    background: '#FFFFFF',
    surface: '#F2F2F7',
    surfaceSecondary: '#E5E5EA',

    text: '#000000',
    textSecondary: '#3C3C43',
    textTertiary: '#8E8E93',
    textInverse: '#FFFFFF',

    border: '#C6C6C8',
    borderLight: '#E5E5EA',

    overlay: 'rgba(0, 0, 0, 0.4)',
    shadow: 'rgba(0, 0, 0, 0.1)',

    card: '#FFFFFF',
    cardElevated: '#FFFFFF',

    input: '#F2F2F7',
    inputBorder: '#C6C6C8',
    inputFocused: '#007AFF',
  },
  dark: {
    primary: '#0A84FF',
    secondary: '#5E5CE6',
    success: '#32D74B',
    warning: '#FF9F0A',
    error: '#FF453A',
    info: '#64D2FF',

    background: '#000000',
    surface: '#1C1C1E',
    surfaceSecondary: '#2C2C2E',

    text: '#FFFFFF',
    textSecondary: '#EBEBF5',
    textTertiary: '#8E8E93',
    textInverse: '#000000',

    border: '#38383A',
    borderLight: '#2C2C2E',

    overlay: 'rgba(0, 0, 0, 0.6)',
    shadow: 'rgba(0, 0, 0, 0.3)',

    card: '#1C1C1E',
    cardElevated: '#2C2C2E',

    input: '#1C1C1E',
    inputBorder: '#38383A',
    inputFocused: '#0A84FF',
  },
} as const;

export type ColorScheme = keyof typeof colors;
export type ColorToken = keyof typeof colors.light;
