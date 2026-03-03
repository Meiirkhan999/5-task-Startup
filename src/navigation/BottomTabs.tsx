import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer, DarkTheme, Theme } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import CheckScreen from '../screens/CheckScreen';
import ReportScreen from '../screens/ReportScreen';
import HistoryScreen from '../screens/HistoryScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../i18n/translations';
import { colors } from '../theme';

export type RootTabParamList = {
  Home: undefined;
  Check: undefined;
  Report: undefined;
  History: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const navTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.surface,
    text: colors.textPrimary,
    border: colors.border,
    primary: colors.accentBlue
  }
};

const BottomTabs = () => {
  const { language } = useLanguage();

  return (
    <NavigationContainer theme={navTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: colors.surface,
            borderTopColor: colors.border
          },
          tabBarActiveTintColor: colors.accentBlue,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarIcon: ({ color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap = 'shield';
            if (route.name === 'Home') iconName = 'shield';
            if (route.name === 'Check') iconName = 'search';
            if (route.name === 'Report') iconName = 'alert-circle';
            if (route.name === 'History') iconName = 'time';
            if (route.name === 'Settings') iconName = 'settings';
            return <Ionicons name={iconName} size={size} color={color} />;
          }
        })}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: t(language, 'tabHome') }}
        />
        <Tab.Screen
          name="Check"
          component={CheckScreen}
          options={{ title: t(language, 'tabCheck') }}
        />
        <Tab.Screen
          name="Report"
          component={ReportScreen}
          options={{ title: t(language, 'tabReport') }}
        />
        <Tab.Screen
          name="History"
          component={HistoryScreen}
          options={{ title: t(language, 'tabHistory') }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: t(language, 'tabSettings') }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default BottomTabs;

