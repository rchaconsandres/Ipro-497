import { PropsWithChildren } from 'react';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import { ThemedView } from '@/components/themed-view';
import { type Accent, BottomTabInset, Gradients, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type IconName = Parameters<typeof Icon>[0];

type ScreenProps = PropsWithChildren<{
  title: string;
  subtitle?: string;
  /** Which section's gradient to use for the header banner. */
  accent?: Accent;
  /** Icon shown in the header banner. */
  icon?: Pick<IconName, 'ios' | 'md'>;
}>;

/**
 * Shared wrapper for every tab screen: a scrollable page with a colorful header
 * banner that stays clear of the notch, status bar, and tab bar on each platform.
 */
export function Screen({ title, subtitle, accent = 'home', icon, children }: ScreenProps) {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <ThemedView style={styles.container}>
        <View style={styles.header}>
          <View style={[styles.hero, { backgroundImage: Gradients[accent] }]}>
            {/* Decorative bubbles for a bit of depth. */}
            <View style={[styles.bubble, styles.bubbleLarge]} />
            <View style={[styles.bubble, styles.bubbleSmall]} />

            <View style={styles.heroText}>
              <Text style={styles.title}>{title}</Text>
              {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
            </View>
            {icon && (
              <View style={styles.heroIcon}>
                <Icon {...icon} color="#FFFFFF" size={30} />
              </View>
            )}
          </View>
        </View>
        <ThemedView style={styles.body}>{children}</ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    maxWidth: MaxContentWidth,
    flexGrow: 1,
  },
  header: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.four,
  },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.four,
    borderRadius: 28,
    overflow: 'hidden',
    boxShadow: '0px 10px 24px rgba(37, 99, 235, 0.22)',
  },
  heroText: {
    flex: 1,
    gap: Spacing.two,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 30,
    lineHeight: 38,
    fontWeight: 800,
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 16,
    lineHeight: 22,
    fontWeight: 500,
    opacity: 0.95,
  },
  heroIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
  bubble: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  bubbleLarge: {
    width: 180,
    height: 180,
    borderRadius: 90,
    top: -70,
    right: -50,
  },
  bubbleSmall: {
    width: 90,
    height: 90,
    borderRadius: 45,
    bottom: -40,
    left: -20,
  },
  body: {
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
  },
});
