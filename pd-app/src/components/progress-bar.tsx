import { StyleSheet, View } from 'react-native';

import { Gradients, gradientStyle } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ProgressBarProps = {
  /** A number from 0 to 1. */
  progress: number;
  /** Gradient for the filled part. Defaults to the Checklist gradient. */
  gradient?: string;
};

export function ProgressBar({ progress, gradient = Gradients.checklist }: ProgressBarProps) {
  const theme = useTheme();

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(progress * 100) }}
      style={[styles.track, { backgroundColor: theme.backgroundSelected }]}>
      <View style={[styles.fill, { ...gradientStyle(gradient), width: `${progress * 100}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 10,
    borderRadius: 5,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 5,
  },
});
