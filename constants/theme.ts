/**
 * Theme colors for light and dark modes
 */

export type ThemeMode = "light" | "dark";

export const lightTheme = {
  // Primary colors
  primary: "#4A90E2",
  primaryDark: "#357ABD",
  primaryLight: "#6BA3E8",

  // Background colors
  background: "#F5F7FA",
  backgroundSecondary: "#FFFFFF",
  backgroundTertiary: "#EAF4FF",

  // Text colors
  text: "#1C1C1E",
  textSecondary: "#7D7D7D",
  textTertiary: "#AEAEB2",

  // Status colors
  success: "#34C759",
  warning: "#FF9500",
  error: "#FF3B30",
  info: "#5AC8FA",

  // UI colors
  border: "#E5E5EA",
  card: "#FFFFFF",
  shadow: "#000000",

  // Accent colors
  accent1: "#4A90E2",
  accent2: "#34C759",
  accent3: "#FF9500",
  accent4: "#AF52DE",

  // Code block
  codeBackground: "#1C1C1E",
  codeText: "#FFFFFF",
};

export const darkTheme = {
  // Primary colors
  primary: "#5AC8FA",
  primaryDark: "#4A90E2",
  primaryLight: "#6BA3E8",

  // Background colors
  background: "#000000",
  backgroundSecondary: "#1C1C1E",
  backgroundTertiary: "#2C2C2E",

  // Text colors
  text: "#FFFFFF",
  textSecondary: "#AEAEB2",
  textTertiary: "#7D7D7D",

  // Status colors
  success: "#30D158",
  warning: "#FF9F0A",
  error: "#FF453A",
  info: "#64D2FF",

  // UI colors
  border: "#38383A",
  card: "#1C1C1E",
  shadow: "#000000",

  // Accent colors
  accent1: "#5AC8FA",
  accent2: "#30D158",
  accent3: "#FF9F0A",
  accent4: "#BF5AF2",

  // Code block
  codeBackground: "#2C2C2E",
  codeText: "#FFFFFF",
};

export const themes = {
  light: lightTheme,
  dark: darkTheme,
};

// Legacy Colors export for compatibility
export const Colors = {
  light: {
    text: lightTheme.text,
    background: lightTheme.background,
    tint: lightTheme.primary,
    icon: lightTheme.textSecondary,
    tabIconDefault: lightTheme.textSecondary,
    tabIconSelected: lightTheme.primary,
  },
  dark: {
    text: darkTheme.text,
    background: darkTheme.background,
    tint: darkTheme.primary,
    icon: darkTheme.textSecondary,
    tabIconDefault: darkTheme.textSecondary,
    tabIconSelected: darkTheme.primary,
  },
};

export const Fonts = {
  sans: "system-ui",
  serif: "serif",
  rounded: "ui-rounded",
  mono: "monospace",
};
