import React, { useEffect, useState } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { ExerciseCard } from '@/components/ExerciseCard';
import { Ionicons } from '@expo/vector-icons';
import { exercises } from '@/data/exercises';
import { getCompletedExercises } from '@/utils/storage';

export default function ExercisesTabScreen() {
  const router = useRouter();
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);

  useEffect(() => {
    loadCompletedExercises();
    const interval = setInterval(loadCompletedExercises, 1000);
    return () => clearInterval(interval);
  }, []);

  const loadCompletedExercises = async () => {
    const completed = await getCompletedExercises();
    setCompletedExercises(completed);
  };

  const completedCount = completedExercises.length;
  const totalExercises = exercises.length;
  const completionRate =
    totalExercises > 0 ? Math.round((completedCount / totalExercises) * 100) : 0;

  const getExerciseColor = (index: number): string => {
    const colors = ['#4A90E2', '#34C759', '#FF9500', '#AF52DE', '#FF3B30', '#5AC8FA'];
    return colors[index % colors.length];
  };

  return (
    <ThemedView style={styles.container} lightColor="#F5F7FA" darkColor="#F5F7FA">
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <ThemedText style={styles.title}>Exercises</ThemedText>
            <ThemedText style={styles.subtitle}>
              Practice coding with hands-on exercises
            </ThemedText>
          </View>
        </View>

        {/* Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <View style={styles.progressIconContainer}>
              <Ionicons name="code-slash" size={32} color="#4A90E2" />
            </View>
            <View style={styles.progressContent}>
              <ThemedText style={styles.progressLabel}>Completion Rate</ThemedText>
              <ThemedText style={styles.progressPercentage}>{completionRate}%</ThemedText>
            </View>
          </View>
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${completionRate}%` },
                ]}
              />
            </View>
          </View>
          <View style={styles.progressStats}>
            <ThemedText style={styles.progressStatText}>
              {completedCount} of {totalExercises} completed
            </ThemedText>
          </View>
        </View>

        {/* Exercises List */}
        <View style={styles.exercisesSection}>
          <View style={styles.sectionHeader}>
            <ThemedText style={styles.sectionTitle}>
              Coding Exercises ({totalExercises})
            </ThemedText>
          </View>
          <View style={styles.exercisesList}>
            {exercises.map((exercise, index) => {
              const isCompleted = completedExercises.includes(exercise.id);
              const exerciseColor = getExerciseColor(index);

              return (
                <TouchableOpacity
                  key={exercise.id}
                  style={[
                    styles.exerciseCard,
                    { borderLeftColor: exerciseColor },
                    isCompleted && styles.exerciseCardCompleted,
                  ]}
                  onPress={() => router.push(`/exercises/${exercise.id}`)}
                  activeOpacity={0.8}>
                  <View style={styles.exerciseCardContent}>
                    <View style={styles.exerciseHeader}>
                      <View
                        style={[
                          styles.exerciseIconContainer,
                          { backgroundColor: `${exerciseColor}15` },
                        ]}>
                        <Ionicons name="code" size={20} color={exerciseColor} />
                      </View>
                      <View style={styles.exerciseNumberBadge}>
                        <ThemedText style={styles.exerciseNumber}>
                          {index + 1}
                        </ThemedText>
                      </View>
                      {isCompleted && (
                        <View style={styles.completedIcon}>
                          <Ionicons name="checkmark-circle" size={24} color="#34C759" />
                        </View>
                      )}
                    </View>
                    <ThemedText style={styles.exerciseTitle}>
                      {exercise.title}
                    </ThemedText>
                    <ThemedText style={styles.exerciseDescription} numberOfLines={2}>
                      {exercise.description.split('\n')[0]}
                    </ThemedText>
                    <View style={styles.exerciseFooter}>
                      <View style={styles.exerciseDifficulty}>
                        <Ionicons name="flame" size={16} color="#FF9500" />
                        <ThemedText style={styles.exerciseDifficultyText}>
                          Beginner
                        </ThemedText>
                      </View>
                      <Ionicons name="arrow-forward-circle" size={24} color="#4A90E2" />
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Motivation Card */}
        {completedCount < totalExercises && (
          <View style={styles.motivationCard}>
            <Ionicons name="trophy" size={32} color="#FF9500" />
            <View style={styles.motivationContent}>
              <ThemedText style={styles.motivationTitle}>Keep Practicing!</ThemedText>
              <ThemedText style={styles.motivationText}>
                You've completed {completedCount} exercises. Complete all {totalExercises} to
                master Python fundamentals!
              </ThemedText>
            </View>
          </View>
        )}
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
  progressCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 24,
    marginBottom: 24,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
  },
  progressIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#4A90E215',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressContent: {
    flex: 1,
  },
  progressLabel: {
    fontSize: 14,
    color: '#7D7D7D',
    marginBottom: 4,
  },
  progressPercentage: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  progressBarContainer: {
    marginBottom: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E5EA',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#4A90E2',
    borderRadius: 4,
  },
  progressStats: {
    alignItems: 'center',
  },
  progressStatText: {
    fontSize: 12,
    color: '#7D7D7D',
  },
  exercisesSection: {
    paddingHorizontal: 24,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  exercisesList: {
    gap: 16,
  },
  exerciseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  exerciseCardCompleted: {
    borderLeftColor: '#34C759',
  },
  exerciseCardContent: {
    padding: 20,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  exerciseIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exerciseNumberBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E5E5EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  exerciseNumber: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  completedIcon: {
    marginLeft: 'auto',
  },
  exerciseTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  exerciseDescription: {
    fontSize: 14,
    color: '#7D7D7D',
    lineHeight: 20,
    marginBottom: 16,
  },
  exerciseFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  exerciseDifficulty: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  exerciseDifficultyText: {
    fontSize: 12,
    color: '#7D7D7D',
    fontWeight: '600',
  },
  motivationCard: {
    backgroundColor: '#FFF4E6',
    marginHorizontal: 24,
    marginTop: 8,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    gap: 16,
  },
  motivationContent: {
    flex: 1,
  },
  motivationTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  motivationText: {
    fontSize: 14,
    color: '#1C1C1E',
    lineHeight: 20,
  },
});

