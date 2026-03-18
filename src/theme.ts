// ─── ADS VALLEY — Design System ─────────────────────────────────────────────
// Colors extracted from official ADS VALLEY logo

export const COLORS = {
  // Backgrounds — deep dark navy
  background: '#070B14',
  surface: '#0C1220',
  surfaceElevated: '#111827',
  card: '#161E30',

  // Accent — ADS VALLEY logo blue palette
  accent: '#1E88E5',           // primary brand blue (logo vif)
  accentDark: '#1565C0',       // dark blue (logo foncé)
  accentLight: '#42A5F5',      // light blue highlight
  accentDim: 'rgba(30, 136, 229, 0.15)',
  accentBorder: 'rgba(30, 136, 229, 0.35)',

  // CTA — warm contrast orange
  cta: '#FF6D00',
  ctaDim: 'rgba(255, 109, 0, 0.13)',

  // Text
  text: '#EFF4FF',
  textSub: '#94A3B8',
  textMuted: '#4A5568',

  // Border
  border: 'rgba(255, 255, 255, 0.07)',
  borderLight: 'rgba(255, 255, 255, 0.13)',

  // Gradients (as arrays for LinearGradient)
  gradientHero: ['#070B14', '#0D1828', '#070B14'] as const,
  gradientCard: ['#111827', '#161E30'] as const,
  gradientAccent: ['#1E88E5', '#1565C0'] as const,
  gradientCta: ['#FF6D00', '#E65100'] as const,
};

export const FONTS = {
  heading: 'System',  // Replace with 'Syne-Bold' once fonts are linked
  body: 'System',
  mono: 'Courier New',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const RADIUS = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  full: 999,
};

export const SHADOWS = {
  accent: {
    shadowColor: '#00C8FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
};
