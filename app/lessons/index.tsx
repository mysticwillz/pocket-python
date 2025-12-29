import React, { useEffect, useState } from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { LessonCard } from '@/components/LessonCard';
import { lessons } from '@/data/lessons';
import { getCompletedLessons } from '@/utils/storage';

export default function LessonsListScreen() {
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  useEffect(() => {
    loadCompletedLessons();
  }, []);

  const loadCompletedLessons = async () => {
    const completed = await getCompletedLessons();
    setCompletedLessons(completed);
  };

  return (
    <ThemedView style={styles.container} lightColor="#EAF4FF" darkColor="#EAF4FF">
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.header}>
          <ThemedText style={styles.title}>Python Lessons</ThemedText>
          <ThemedText style={styles.subtitle}>
            Learn Python step by step
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.listContainer}>
          {lessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              id={lesson.id}
              title={lesson.title}
              isCompleted={completedLessons.includes(lesson.id)}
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

