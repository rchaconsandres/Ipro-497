/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#101828',
    background: '#FFFFFF',
    backgroundElement: '#FFFFFF',
    backgroundSelected: '#EEF2FA',
    textSecondary: '#5A6478',
    border: '#E8ECF4',
    tint: '#2563EB',
    tintSoft: '#E6EEFF',
    success: '#059669',
    warning: '#D97706',
    warningSoft: '#FFF4DB',
    // One soft background + strong icon color per app section.
    learn: '#E6EEFF',
    learnIcon: '#2563EB',
    checklist: '#DDF7EC',
    checklistIcon: '#059669',
    articles: '#F1EAFF',
    articlesIcon: '#7C3AED',
    community: '#FFEADB',
    communityIcon: '#EA580C',
  },
  dark: {
    text: '#F4F6FB',
    background: '#0B1020',
    backgroundElement: '#161C2E',
    backgroundSelected: '#232B42',
    textSecondary: '#A6B0C3',
    border: '#232B42',
    tint: '#7EA6FF',
    tintSoft: '#1C2A4D',
    success: '#34D399',
    warning: '#FBBF24',
    warningSoft: '#3A2C0E',
    learn: '#1C2A4D',
    learnIcon: '#7EA6FF',
    checklist: '#0F3326',
    checklistIcon: '#34D399',
    articles: '#2B2150',
    articlesIcon: '#B197FC',
    community: '#3D2216',
    communityIcon: '#FF9A5C',
  },
} as const;

/**
 * Bold gradients for hero banners, buttons and badges. Every stop is dark enough
 * for white text on top, so they work the same in light and dark mode.
 */
export const Gradients = {
  home: 'linear-gradient(135deg, #2563EB, #7C3AED 55%, #DB2777)',
  learn: 'linear-gradient(135deg, #2563EB, #7C3AED)',
  checklist: 'linear-gradient(135deg, #047857, #0E7490)',
  articles: 'linear-gradient(135deg, #7C3AED, #DB2777)',
  community: 'linear-gradient(135deg, #D9480F, #E11D48)',
} as const;

export type Accent = keyof typeof Gradients;

/** Soft drop shadow so white cards stand out on the white background. */
export const CardShadow = '0px 4px 16px rgba(16, 24, 40, 0.08)';

export type Section = 'learn' | 'checklist' | 'articles' | 'community';

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

/**
 * Style for a gradient background with a solid fallback color (the gradient's
 * first color), so the element never turns invisible if the gradient can't draw.
 */
export function gradientStyle(gradient: string) {
  return {
    backgroundColor: gradient.match(/#[0-9A-Fa-f]{6}/)?.[0],
    backgroundImage: gradient,
  };
}
