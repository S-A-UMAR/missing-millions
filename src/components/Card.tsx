import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useAppTheme } from '../context/ThemeContext';
import { RoleThemeKey } from '../styles/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  role?: RoleThemeKey;
  variant?: 'default' | 'cyan' | 'crimson';
}

export const Card: React.FC<CardProps> = ({ children, style, role = 'LOBBY', variant }) => {
  const { appTheme } = useAppTheme();

  // Map variant legacy properties to role keys to ensure backwards compatibility
  let resolvedRole = role;
  if (variant === 'cyan') resolvedRole = 'DETECTIVE';
  if (variant === 'crimson') resolvedRole = 'THIEF';

  const roleColors = appTheme.colors.roles[resolvedRole] || appTheme.colors.roles.LOBBY;

  const clayCardStyle: ViewStyle = {
    backgroundColor: roleColors.surface,
    borderTopWidth: appTheme.clay.borderLightWidth,
    borderLeftWidth: appTheme.clay.borderLightWidth,
    borderBottomWidth: appTheme.clay.borderDarkWidth,
    borderRightWidth: appTheme.clay.borderDarkWidth,
    
    borderColor: roleColors.primary,
    borderTopColor: roleColors.highlight,
    borderLeftColor: roleColors.highlight,
    borderBottomColor: roleColors.bevel,
    borderRightColor: roleColors.bevel,
    
    borderRadius: appTheme.borderRadius.lg,
    padding: appTheme.spacing.lg,
    marginVertical: appTheme.spacing.md,
    ...appTheme.clay.outerShadow,
  };

  return (
    <View style={[clayCardStyle, style]}>
      {children}
    </View>
  );
};
