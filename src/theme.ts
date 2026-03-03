export const colors = {
  background: '#0F172A',
  surface: '#020617',
  surfaceAlt: '#111827',
  textPrimary: '#E5E7EB',
  textSecondary: '#9CA3AF',
  accentBlue: '#38BDF8',
  accentGreen: '#22C55E',
  accentRed: '#F97373',
  warning: '#FACC15',
  border: '#1F2937',
  chipBg: '#111827',
  premiumGold: '#FACC6B'
};

export const gradients = {
  primary: ['#22C55E', '#38BDF8'],
  danger: ['#F97373', '#F97316'],
  warning: ['#FACC15', '#F97316'],
  premium: ['#FB923C', '#FACC6B', '#FDE68A']
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24
};

export const radius = {
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32
};

export const typography = {
  title: {
    fontSize: 24,
    fontWeight: '700' as const
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500' as const
  },
  body: {
    fontSize: 14,
    fontWeight: '400' as const
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const
  }
};
