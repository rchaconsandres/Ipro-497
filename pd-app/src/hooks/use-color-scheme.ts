/**
 * The app always uses the light (white background) theme, even when the
 * phone is set to dark mode.
 */
export function useColorScheme(): 'light' | 'dark' {
  return 'light';
}
