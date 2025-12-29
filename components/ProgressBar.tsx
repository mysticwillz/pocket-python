import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { useTheme } from '@/contexts/ThemeContext';

interface ProgressBarProps {
  current: number;
  total: number;
  label?: string;
}

export function ProgressBar({ current, total, label }: ProgressBarProps) {
  const { colors } = useTheme();
  const percentage = total > 0 ? (current / total) * 100 : 0;

  return (
    <View style={styles.container}>
      {label && (
        <View style={styles.labelContainer}>
          <ThemedText style={[styles.label, { color: colors.text }]}>{label}</ThemedText>
          <ThemedText style={[styles.percentage, { color: colors.primary }]}>
            {Math.round(percentage)}%
          </ThemedText>
        </View>
      )}
      <View style={[styles.barContainer, { backgroundColor: colors.border }]}>
        <View
          style={[
            styles.bar,
            { width: `${percentage}%`, backgroundColor: colors.primary },
          ]}
        />
      </View>
      <ThemedText style={[styles.count, { color: colors.textSecondary }]}>
        {current} of {total} completed
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  labelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  percentage: {
    fontSize: 16,
    fontWeight: '600',
  },
  barContainer: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    borderRadius: 4,
  },
  count: {
    fontSize: 14,
    marginTop: 4,
  },
});

