export type RoleThemeKey =
  | 'THIEF'
  | 'DETECTIVE'
  | 'WITNESS'
  | 'INNOCENT'
  | 'MASTERMIND'
  | 'INFORMANT'
  | 'DECOY'
  | 'GUARDIAN'
  | 'PROFILER'
  | 'BOUNTY_HUNTER'
  | 'MOLE'
  | 'LOBBY';
export type ThemeMode = 'light' | 'dark';

export interface RoleColors {
  bg: string;
  surface: string;
  primary: string;
  highlight: string;
  bevel: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  inputBg: string;
  inputBorder: string;
  divider: string;
  statusBarStyle: 'dark-content' | 'light-content';
}

export interface AppTheme {
  mode: ThemeMode;
  colors: {
    background: string;
    surface: string;
    border: string;
    textPrimary: string;
    textSecondary: string;
    textMuted: string;
    accentCyan: string;
    accentGold: string;
    accentRed: string;
    inputBg: string;
    inputBorder: string;
    roles: Record<RoleThemeKey, RoleColors>;
  };
  fonts: {
    regular: string;
    bold: string;
    monospace: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  borderRadius: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    round: number;
  };
  clay: {
    borderLightWidth: number;
    borderDarkWidth: number;
    outerShadow: {
      shadowColor: string;
      shadowOffset: { width: number; height: number };
      shadowOpacity: number;
      shadowRadius: number;
      elevation: number;
    };
  };
  shadows: {
    sm: any;
    md: any;
    lg: any;
    xl: any;
  };
}

const sharedTokens = {
  fonts: {
    regular: 'System',
    bold: 'System',
    monospace: 'Courier',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 10,
    md: 16,
    lg: 24,
    xl: 32,
    round: 9999,
  },
  clay: {
    borderLightWidth: 2,
    borderDarkWidth: 4,
    outerShadow: {
      shadowColor: '#1e0a3d',
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.12,
      shadowRadius: 14,
      elevation: 6,
    },
  },
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 4,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.2,
      shadowRadius: 16,
      elevation: 8,
    },
    xl: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.25,
      shadowRadius: 24,
      elevation: 12,
    },
  },
};

const lightRoles: Record<RoleThemeKey, RoleColors> = {
  LOBBY: {
    bg: '#f4f6fb',
    surface: '#ffffff',
    primary: '#818cf8',
    highlight: '#ffffff',
    bevel: '#cbd5e1',
    text: '#1e1b4b',
    textSecondary: '#4f46e5',
    textMuted: '#94a3b8',
    inputBg: '#f8fafc',
    inputBorder: '#cbd5e1',
    divider: 'rgba(0,0,0,0.06)',
    statusBarStyle: 'dark-content',
  },
  THIEF: {
    bg: '#ffebee',
    surface: '#ffffff',
    primary: '#f87171',
    highlight: '#ffffff',
    bevel: '#fca5a5',
    text: '#7f1d1d',
    textSecondary: '#ef4444',
    textMuted: '#fca5a5',
    inputBg: '#fff5f5',
    inputBorder: '#fca5a5',
    divider: 'rgba(239,83,80,0.08)',
    statusBarStyle: 'dark-content',
  },
  DETECTIVE: {
    bg: '#e0f2fe',
    surface: '#ffffff',
    primary: '#38bdf8',
    highlight: '#ffffff',
    bevel: '#bae6fd',
    text: '#0c4a6e',
    textSecondary: '#0284c7',
    textMuted: '#60a5c8',
    inputBg: '#f0f9ff',
    inputBorder: '#bae6fd',
    divider: 'rgba(14,165,233,0.08)',
    statusBarStyle: 'dark-content',
  },
  WITNESS: {
    bg: '#e8f5e9',
    surface: '#ffffff',
    primary: '#4ade80',
    highlight: '#ffffff',
    bevel: '#bbf7d0',
    text: '#14532d',
    textSecondary: '#16a34a',
    textMuted: '#5db87a',
    inputBg: '#f0fdf4',
    inputBorder: '#bbf7d0',
    divider: 'rgba(34,197,94,0.08)',
    statusBarStyle: 'dark-content',
  },
  INNOCENT: {
    bg: '#faf5ff',
    surface: '#ffffff',
    primary: '#c084fc',
    highlight: '#ffffff',
    bevel: '#e9d5ff',
    text: '#581c87',
    textSecondary: '#9333ea',
    textMuted: '#b07bd3',
    inputBg: '#fdf8ff',
    inputBorder: '#e9d5ff',
    divider: 'rgba(168,85,247,0.08)',
    statusBarStyle: 'dark-content',
  },
  MASTERMIND: {
    bg: '#fef3c7',
    surface: '#ffffff',
    primary: '#f59e0b',
    highlight: '#ffffff',
    bevel: '#fbbf24',
    text: '#92400e',
    textSecondary: '#d97706',
    textMuted: '#ca8a04',
    inputBg: '#fffbeb',
    inputBorder: '#fbbf24',
    divider: 'rgba(217,119,6,0.08)',
    statusBarStyle: 'dark-content',
  },
  INFORMANT: {
    bg: '#f5f3ff',
    surface: '#ffffff',
    primary: '#8b5cf6',
    highlight: '#ffffff',
    bevel: '#c4b5fd',
    text: '#4c1d95',
    textSecondary: '#7c3aed',
    textMuted: '#a78bfa',
    inputBg: '#faf5ff',
    inputBorder: '#c4b5fd',
    divider: 'rgba(124,58,237,0.08)',
    statusBarStyle: 'dark-content',
  },
  DECOY: {
    bg: '#fce7f3',
    surface: '#ffffff',
    primary: '#ec4899',
    highlight: '#ffffff',
    bevel: '#f472b6',
    text: '#831843',
    textSecondary: '#db2777',
    textMuted: '#ec0856',
    inputBg: '#fff5f8',
    inputBorder: '#f472b6',
    divider: 'rgba(236,72,153,0.08)',
    statusBarStyle: 'dark-content',
  },
  GUARDIAN: {
    bg: '#dbeafe',
    surface: '#ffffff',
    primary: '#3b82f6',
    highlight: '#ffffff',
    bevel: '#93c5fd',
    text: '#1e3a8a',
    textSecondary: '#1d4ed8',
    textMuted: '#60a5fa',
    inputBg: '#f0f9ff',
    inputBorder: '#93c5fd',
    divider: 'rgba(59,130,246,0.08)',
    statusBarStyle: 'dark-content',
  },
  PROFILER: {
    bg: '#ecfdf5',
    surface: '#ffffff',
    primary: '#10b981',
    highlight: '#ffffff',
    bevel: '#6ee7b7',
    text: '#065f46',
    textSecondary: '#059669',
    textMuted: '#34d399',
    inputBg: '#f0fdf4',
    inputBorder: '#6ee7b7',
    divider: 'rgba(16,185,129,0.08)',
    statusBarStyle: 'dark-content',
  },
  BOUNTY_HUNTER: {
    bg: '#fed7aa',
    surface: '#ffffff',
    primary: '#ff7f00',
    highlight: '#ffffff',
    bevel: '#fb923c',
    text: '#7c2d12',
    textSecondary: '#ea580c',
    textMuted: '#f97316',
    inputBg: '#ffedd5',
    inputBorder: '#fb923c',
    divider: 'rgba(249,115,22,0.08)',
    statusBarStyle: 'dark-content',
  },
  MOLE: {
    bg: '#fef2f2',
    surface: '#ffffff',
    primary: '#dc2626',
    highlight: '#ffffff',
    bevel: '#fca5a5',
    text: '#7f1d1d',
    textSecondary: '#b91c1c',
    textMuted: '#ef4444',
    inputBg: '#fef5f5',
    inputBorder: '#fca5a5',
    divider: 'rgba(220,38,38,0.08)',
    statusBarStyle: 'dark-content',
  },
};

const darkRoles: Record<RoleThemeKey, RoleColors> = {
  LOBBY: {
    bg: '#12101a',
    surface: '#1e1b2e',
    primary: '#818cf8',
    highlight: '#6366f1',
    bevel: '#312e81',
    text: '#e0dbf5',
    textSecondary: '#a89ec0',
    textMuted: '#6b6080',
    inputBg: 'rgba(255,255,255,0.05)',
    inputBorder: '#2d2a45',
    divider: 'rgba(255,255,255,0.06)',
    statusBarStyle: 'light-content',
  },
  THIEF: {
    bg: '#1a0a0a',
    surface: '#261010',
    primary: '#f87171',
    highlight: '#ef4444',
    bevel: '#7f1d1d',
    text: '#fecaca',
    textSecondary: '#f08080',
    textMuted: '#a55252',
    inputBg: 'rgba(248,113,113,0.06)',
    inputBorder: '#3b1515',
    divider: 'rgba(248,113,113,0.08)',
    statusBarStyle: 'light-content',
  },
  DETECTIVE: {
    bg: '#050e1a',
    surface: '#0a1929',
    primary: '#38bdf8',
    highlight: '#0ea5e9',
    bevel: '#075985',
    text: '#bae6fd',
    textSecondary: '#60b8e0',
    textMuted: '#3a7ea0',
    inputBg: 'rgba(56,189,248,0.06)',
    inputBorder: '#0c2236',
    divider: 'rgba(56,189,248,0.08)',
    statusBarStyle: 'light-content',
  },
  WITNESS: {
    bg: '#061209',
    surface: '#0a1e10',
    primary: '#4ade80',
    highlight: '#22c55e',
    bevel: '#166534',
    text: '#bbf7d0',
    textSecondary: '#5ab878',
    textMuted: '#2e6640',
    inputBg: 'rgba(74,222,128,0.06)',
    inputBorder: '#0c2616',
    divider: 'rgba(74,222,128,0.08)',
    statusBarStyle: 'light-content',
  },
  INNOCENT: {
    bg: '#100a1a',
    surface: '#1a0f2e',
    primary: '#c084fc',
    highlight: '#a855f7',
    bevel: '#6b21a8',
    text: '#e9d5ff',
    textSecondary: '#b07bd3',
    textMuted: '#6d4a8a',
    inputBg: 'rgba(192,132,252,0.06)',
    inputBorder: '#2a1645',
    divider: 'rgba(192,132,252,0.08)',
    statusBarStyle: 'light-content',
  },
  MASTERMIND: {
    bg: '#1a1409',
    surface: '#2a1f0a',
    primary: '#f59e0b',
    highlight: '#fbbf24',
    bevel: '#92400e',
    text: '#fef3c7',
    textSecondary: '#fcd34d',
    textMuted: '#ca8a04',
    inputBg: 'rgba(245,158,11,0.06)',
    inputBorder: '#3c2415',
    divider: 'rgba(245,158,11,0.08)',
    statusBarStyle: 'light-content',
  },
  INFORMANT: {
    bg: '#14091a',
    surface: '#1f0f36',
    primary: '#8b5cf6',
    highlight: '#a78bfa',
    bevel: '#6d28d9',
    text: '#ede9fe',
    textSecondary: '#c4b5fd',
    textMuted: '#7c3aed',
    inputBg: 'rgba(139,92,246,0.06)',
    inputBorder: '#2a1547',
    divider: 'rgba(139,92,246,0.08)',
    statusBarStyle: 'light-content',
  },
  DECOY: {
    bg: '#1a090f',
    surface: '#2a0f1f',
    primary: '#ec4899',
    highlight: '#f472b6',
    bevel: '#831843',
    text: '#fce7f3',
    textSecondary: '#f472b6',
    textMuted: '#db2777',
    inputBg: 'rgba(236,72,153,0.06)',
    inputBorder: '#3c1626',
    divider: 'rgba(236,72,153,0.08)',
    statusBarStyle: 'light-content',
  },
  GUARDIAN: {
    bg: '#0a1019',
    surface: '#0f1929',
    primary: '#3b82f6',
    highlight: '#93c5fd',
    bevel: '#1e40af',
    text: '#dbeafe',
    textSecondary: '#60a5fa',
    textMuted: '#3b82f6',
    inputBg: 'rgba(59,130,246,0.06)',
    inputBorder: '#1e3a5f',
    divider: 'rgba(59,130,246,0.08)',
    statusBarStyle: 'light-content',
  },
  PROFILER: {
    bg: '#061209',
    surface: '#0d1f15',
    primary: '#10b981',
    highlight: '#6ee7b7',
    bevel: '#065f46',
    text: '#ecfdf5',
    textSecondary: '#6ee7b7',
    textMuted: '#059669',
    inputBg: 'rgba(16,185,129,0.06)',
    inputBorder: '#0f453f',
    divider: 'rgba(16,185,129,0.08)',
    statusBarStyle: 'light-content',
  },
  BOUNTY_HUNTER: {
    bg: '#140a01',
    surface: '#1f1208',
    primary: '#ff7f00',
    highlight: '#fb923c',
    bevel: '#7c2d12',
    text: '#fed7aa',
    textSecondary: '#fb923c',
    textMuted: '#ea580c',
    inputBg: 'rgba(255,127,0,0.06)',
    inputBorder: '#3b2416',
    divider: 'rgba(255,127,0,0.08)',
    statusBarStyle: 'light-content',
  },
  MOLE: {
    bg: '#1a0a0a',
    surface: '#2a1010',
    primary: '#dc2626',
    highlight: '#fca5a5',
    bevel: '#7f1d1d',
    text: '#fee2e2',
    textSecondary: '#fca5a5',
    textMuted: '#991b1b',
    inputBg: 'rgba(220,38,38,0.06)',
    inputBorder: '#3b1515',
    divider: 'rgba(220,38,38,0.08)',
    statusBarStyle: 'light-content',
  },
};

export function getTheme(mode: ThemeMode = 'light'): AppTheme {
  const isDark = mode === 'dark';
  const roles = isDark ? darkRoles : lightRoles;
  const lobby = roles.LOBBY;

  return {
    mode,
    colors: {
      background: lobby.bg,
      surface: lobby.surface,
      border: lobby.divider,
      textPrimary: lobby.text,
      textSecondary: lobby.textSecondary,
      textMuted: lobby.textMuted,
      accentCyan: isDark ? '#38bdf8' : '#0ea5e9',
      accentGold: '#f59e0b',
      accentRed: isDark ? '#f87171' : '#ef4444',
      inputBg: lobby.inputBg,
      inputBorder: lobby.inputBorder,
      roles,
    },
    shadows: sharedTokens.shadows,
    ...sharedTokens,
  };
}

// Default export for backwards compat (light theme)
export const theme = getTheme('light');
