import React, { useEffect, useState } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { QuizCard } from '@/components/QuizCard';
import { Ionicons } from '@expo/vector-icons';
import { quizzes } from '@/data/quizzes';
import { getCompletedQuizzes, getQuizScores } from '@/utils/storage';

export default function QuizzesTabScreen() {
  const router = useRouter();
  const [completedQuizzes, setCompletedQuizzes] = useState<string[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({});

  useEffect(() => {
    loadQuizData();
    const interval = setInterval(loadQuizData, 1000);
    return () => clearInterval(interval);
  }, []);

  const loadQuizData = async () => {
    const [completed, quizScores] = await Promise.all([
      getCompletedQuizzes(),
      getQuizScores(),
    ]);
    setCompletedQuizzes(completed);
    setScores(quizScores);
  };

  const completedCount = completedQuizzes.length;
  const totalQuizzes = quizzes.length;
  const averageScore =
    completedCount > 0
      ? Math.round(
          Object.values(scores).reduce((sum, score) => sum + score, 0) /
            completedCount
        )
      : 0;

  return (
    <ThemedView style={styles.container} lightColor="#F5F7FA" darkColor="#F5F7FA">
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <ThemedText style={styles.title}>Quizzes</ThemedText>
            <ThemedText style={styles.subtitle}>
              Test your Python knowledge
            </ThemedText>
          </View>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: '#FF950015' }]}>
              <Ionicons name="trophy" size={24} color="#FF9500" />
            </View>
            <View style={styles.statContent}>
              <ThemedText style={styles.statNumber}>{completedCount}</ThemedText>
              <ThemedText style={styles.statLabel}>Completed</ThemedText>
            </View>
          </View>
          <View style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: '#4A90E215' }]}>
              <Ionicons name="stats-chart" size={24} color="#4A90E2" />
            </View>
            <View style={styles.statContent}>
              <ThemedText style={styles.statNumber}>{averageScore}%</ThemedText>
              <ThemedText style={styles.statLabel}>Avg Score</ThemedText>
            </View>
          </View>
        </View>

        {/* Quizzes List */}
        <View style={styles.listSection}>
          <View style={styles.listHeader}>
            <ThemedText style={styles.sectionTitle}>
              Available Quizzes ({totalQuizzes})
            </ThemedText>
          </View>
          <View style={styles.listContainer}>
            {quizzes.map((quiz, index) => (
              <TouchableOpacity
                key={quiz.id}
                style={styles.quizCardWrapper}
                onPress={() => router.push(`/quizzes/${quiz.id}`)}
                activeOpacity={0.7}>
                <View style={styles.quizCard}>
                  <View style={styles.quizCardHeader}>
                    <View style={styles.quizNumberBadge}>
                      <ThemedText style={styles.quizNumber}>{index + 1}</ThemedText>
                    </View>
                    {completedQuizzes.includes(quiz.id) && (
                      <View style={styles.completedBadge}>
                        <Ionicons name="checkmark-circle" size={20} color="#34C759" />
                      </View>
                    )}
                  </View>
                  <ThemedText style={styles.quizTitle}>{quiz.title}</ThemedText>
                  <ThemedText style={styles.quizSubtitle}>
                    {quiz.questions.length} questions
                  </ThemedText>
                  {scores[quiz.id] !== undefined && (
                    <View style={styles.scoreContainer}>
                      <View style={styles.scoreBar}>
                        <View
                          style={[
                            styles.scoreBarFill,
                            {
                              width: `${scores[quiz.id]}%`,
                              backgroundColor:
                                scores[quiz.id] >= 80
                                  ? '#34C759'
                                  : scores[quiz.id] >= 60
                                  ? '#FF9500'
                                  : '#FF3B30',
                            },
                          ]}
                        />
                      </View>
                      <ThemedText style={styles.scoreText}>
                        Score: {scores[quiz.id]}%
                      </ThemedText>
                    </View>
                  )}
                  <View style={styles.quizFooter}>
                    <Ionicons name="arrow-forward-circle" size={24} color="#4A90E2" />
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  header: {
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#7D7D7D',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statContent: {
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#7D7D7D',
  },
  listSection: {
    paddingHorizontal: 24,
  },
  listHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  listContainer: {
    gap: 16,
  },
  quizCardWrapper: {
    marginBottom: 4,
  },
  quizCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  quizCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  quizNumberBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4A90E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quizNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  completedBadge: {
    padding: 4,
  },
  quizTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  quizSubtitle: {
    fontSize: 14,
    color: '#7D7D7D',
    marginBottom: 12,
  },
  scoreContainer: {
    marginTop: 12,
    marginBottom: 8,
  },
  scoreBar: {
    height: 6,
    backgroundColor: '#E5E5EA',
    borderRadius: 3,
    marginBottom: 8,
    overflow: 'hidden',
  },
  scoreBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  scoreText: {
    fontSize: 12,
    color: '#7D7D7D',
    fontWeight: '600',
  },
  quizFooter: {
    alignItems: 'flex-end',
    marginTop: 8,
  },
});

