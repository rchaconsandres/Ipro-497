import { Link, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { Gradients, Spacing, type Section } from '@/constants/theme';

type IconName = Parameters<typeof Icon>[0];

const SECTIONS: {
  section: Section;
  href: Href;
  title: string;
  description: string;
  icon: Pick<IconName, 'ios' | 'md'>;
}[] = [
  {
    section: 'learn',
    href: '/learn',
    title: 'Learn',
    description: 'Build your PD knowledge at your own pace',
    icon: { ios: 'book.fill', md: 'menu_book' },
  },
  {
    section: 'checklist',
    href: '/checklist',
    title: 'Checklist',
    description: 'Step-by-step support for your treatments',
    icon: { ios: 'checklist', md: 'checklist' },
  },
  {
    section: 'articles',
    href: '/articles',
    title: 'Articles',
    description: 'Helpful reads and tips for everyday living',
    icon: { ios: 'newspaper.fill', md: 'article' },
  },
  {
    section: 'community',
    href: '/community',
    title: 'Community',
    description: 'Connect, share, and learn from others',
    icon: { ios: 'person.3.fill', md: 'groups' },
  },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning!';
  if (hour < 18) return 'Good afternoon!';
  return 'Good evening!';
}

export default function HomeScreen() {
  return (
    <Screen
      title={getGreeting()}
      subtitle="You're taking an important step for your health."
      icon={{ ios: 'heart.fill', md: 'favorite' }}>
      {SECTIONS.map((item) => (
        <Link key={item.title} href={item.href} asChild>
          <Pressable
            accessibilityRole="link"
            style={({ pressed }) => [
              styles.sectionCard,
              { backgroundImage: Gradients[item.section] },
              pressed && styles.pressed,
            ]}>
            <View style={styles.bubble} />
            <View style={styles.iconCircle}>
              <Icon {...item.icon} color="#FFFFFF" size={28} />
            </View>
            <View style={styles.sectionText}>
              <ThemedText type="smallBold" style={styles.sectionTitle}>
                {item.title}
              </ThemedText>
              <ThemedText type="small" style={styles.sectionDescription}>
                {item.description}
              </ThemedText>
            </View>
            <View style={styles.chevron}>
              <Icon ios="chevron.right" md="chevron_right" color="#FFFFFF" size={18} />
            </View>
          </Pressable>
        </Link>
      ))}

      <Notice>
        This app is for education only. Always follow the instructions from your PD nurse and
        doctor. In an emergency, call your local emergency number.
      </Notice>
    </Screen>
  );
}

const styles = StyleSheet.create({
  sectionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    padding: Spacing.three,
    borderRadius: Spacing.four,
    minHeight: 96,
    overflow: 'hidden',
    boxShadow: '0px 8px 20px rgba(16, 24, 40, 0.15)',
  },
  bubble: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    right: -40,
    top: -60,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
  chevron: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
  sectionText: {
    flex: 1,
    gap: Spacing.half,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    lineHeight: 26,
    fontWeight: 800,
  },
  sectionDescription: {
    color: '#FFFFFF',
    opacity: 0.95,
  },
  pressed: {
    opacity: 0.7,
  },
});
