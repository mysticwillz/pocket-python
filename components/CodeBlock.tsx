import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { useTheme } from '@/contexts/ThemeContext';

interface CodeBlockProps {
  code: string;
}

export function CodeBlock({ code }: CodeBlockProps) {
  const { colors } = useTheme();
  
  return (
    <ThemedView style={[styles.container, { backgroundColor: colors.codeBackground }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <ThemedText style={[styles.code, { color: colors.codeText }]}>{code}</ThemedText>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
  },
  code: {
    fontFamily: 'monospace',
    fontSize: 14,
    lineHeight: 20,
  },
});

