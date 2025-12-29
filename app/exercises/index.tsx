import React, { useEffect, useState } from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { ExerciseCard } from '@/components/ExerciseCard';
import { exercises } from '@/data/exercises';
import { getCompletedExercises } from '@/utils/storage';

export default function ExercisesListScreen() {
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);

  useEffect(() => {
    loadCompletedExercises();
  }, []);

  const loadCompletedExercises = async () => {
    const completed = await getCompletedExercises();
    setCompletedExercises(completed);
  };

  return (
    <ThemedView style={styles.container} lightColor="#EAF4FF" darkColor="#EAF4FF">
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.header}>
          <ThemedText style={styles.title}>Python Exercises</ThemedText>
          <ThemedText style={styles.subtitle}>
            Practice what you've learned
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.listContainer}>
          {exercises.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              id={exercise.id}
              title={exercise.title}
              isCompleted={completedExercises.includes(exercise.id)}
            />
          ))}
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF4FF',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#7D7D7D',
  },
  listContainer: {
    padding: 16,
    paddingBottom: 32,
  },
});

