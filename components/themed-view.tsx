import { View, type ViewProps, StyleSheet } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({ style, lightColor, darkColor, ...otherProps }: ThemedViewProps) {
  const { colors } = useTheme();
  const backgroundColor = darkColor || lightColor || colors.background;

  return <View style={[{ backgroundColor }, style]} {...otherProps} />;
}
