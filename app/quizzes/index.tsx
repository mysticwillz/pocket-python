import React, { useEffect, useState } from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { QuizCard } from '@/components/QuizCard';
import { quizzes } from '@/data/quizzes';
import { getCompletedQuizzes, getQuizScores } from '@/utils/storage';

export default function QuizzesListScreen() {
  const [completedQuizzes, setCompletedQuizzes] = useState<string[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({});

  useEffect(() => {
    loadQuizData();
  }, []);

  const loadQuizData = async () => {
    const [completed, quizScores] = await Promise.all([
      getCompletedQuizzes(),
      getQuizScores(),
    ]);
    setCompletedQuizzes(completed);
    setScores(quizScores);
  };

  return (
    <ThemedView style={styles.container} lightColor="#EAF4FF" darkColor="#EAF4FF">
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.header}>
          <ThemedText style={styles.title}>Python Quizzes</ThemedText>
          <ThemedText style={styles.subtitle}>
            Test your knowledge
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.listContainer}>
          {quizzes.map((quiz) => (
            <QuizCard
              key={quiz.id}
              id={quiz.id}
              title={quiz.title}
              isCompleted={completedQuizzes.includes(quiz.id)}
              score={scores[quiz.id] ?? null}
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

