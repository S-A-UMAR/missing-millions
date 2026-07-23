import React from 'react';
import { StyleSheet, View, SafeAreaView, StatusBar, ViewStyle } from 'react-native';
import { useAppTheme } from '../context/ThemeContext';
import { RoleThemeKey } from '../styles/theme';

interface ScreenWrapperProps {
  children: React.ReactNode;
  style?: ViewStyle;
  role?: RoleThemeKey;
}

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({ children, style, role = 'LOBBY' }) => {
  const { appTheme } = useAppTheme();
  const roleColors = appTheme.colors.roles[role] || appTheme.colors.roles.LOBBY;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: roleColors.bg }]}>
      <StatusBar
        barStyle={roleColors.statusBarStyle}
        backgroundColor={roleColors.bg}
      />
      <View style={[styles.container, style]}>
        {children}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
});
