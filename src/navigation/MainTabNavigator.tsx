import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from './types';
import { useTheme } from '@hooks/useTheme';

// Screens
import TranslateScreen from '@screens/TranslateScreen';
import PhrasebookScreen from '@screens/PhrasebookScreen';
import PacksScreen from '@screens/PacksScreen';
import HistoryScreen from '@screens/HistoryScreen';
import SettingsScreen from '@screens/SettingsScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainTabNavigator = () => {
  const { colors, isDark } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
        },
      }}>
      <Tab.Screen
        name="Translate"
        component={TranslateScreen}
        options={{
          tabBarLabel: 'Translate',
          tabBarIcon: ({ color }) => <TabIcon name="translate" color={color} />,
        }}
      />
      <Tab.Screen
        name="Phrasebook"
        component={PhrasebookScreen}
        options={{
          tabBarLabel: 'Phrases',
          tabBarIcon: ({ color }) => <TabIcon name="book" color={color} />,
        }}
      />
      <Tab.Screen
        name="Packs"
        component={PacksScreen}
        options={{
          tabBarLabel: 'Packs',
          tabBarIcon: ({ color }) => <TabIcon name="download" color={color} />,
        }}
      />
      <Tab.Screen
        name="History"
        component={HistoryScreen}
        options={{
          tabBarLabel: 'History',
          tabBarIcon: ({ color }) => <TabIcon name="clock" color={color} />,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarLabel: 'Settings',
          tabBarIcon: ({ color }) => <TabIcon name="settings" color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};

// Simple icon placeholder component
const TabIcon: React.FC<{ name: string; color: string }> = ({ name, color }) => {
  const icons: Record<string, string> = {
    translate: '🌐',
    book: '📖',
    download: '📦',
    clock: '🕐',
    settings: '⚙️',
  };

  return <span style={{ fontSize: 24 }}>{icons[name] || '•'}</span>;
};
