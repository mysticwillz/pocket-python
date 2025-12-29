import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

interface QuizCardProps {
  id: string;
  title: string;
  isCompleted?: boolean;
  score?: number | null;
}

export function QuizCard({ id, title, isCompleted = false, score = null }: QuizCardProps) {
  const router = useRouter();

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/quizzes/${id}`)}
      activeOpacity={0.7}>
      <ThemedView style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <ThemedText style={styles.title}>{title}</ThemedText>
          {isCompleted && (
            <Ionicons name="checkmark-circle" size={24} color="#34C759" />
          )}
        </View>
        {score !== null && (
          <ThemedText style={styles.score}>Score: {score}%</ThemedText>
        )}
      </ThemedView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    flex: 1,
    marginRight: 8,
  },
  score: {
    fontSize: 14,
    color: '#7D7D7D',
    marginTop: 4,
  },
});

