import React, { useEffect, useState } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ProgressBar } from '@/components/ProgressBar';
import { Ionicons } from '@expo/vector-icons';
import { getOverallProgress } from '@/utils/storage';
import { lessons } from '@/data/lessons';
import { quizzes } from '@/data/quizzes';
import { exercises } from '@/data/exercises';

export default function HomeScreen() {
  const router = useRouter();
  const [progress, setProgress] = useState({ lessons: 0, quizzes: 0, exercises: 0, total: 0 });

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    const prog = await getOverallProgress();
    setProgress(prog);
  };

  const totalItems = lessons.length + quizzes.length + exercises.length;

  return (
    <ThemedView style={styles.container} lightColor="#EAF4FF" darkColor="#EAF4FF">
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <ThemedText style={styles.title}>Pocket Python</ThemedText>
            <TouchableOpacity
              style={styles.settingsButton}
              onPress={() => router.push('/settings')}
              activeOpacity={0.7}>
              <Ionicons name="settings-outline" size={24} color="#1C1C1E" />
            </TouchableOpacity>
          </View>
          <ThemedText style={styles.subtitle}>Learn Python the fun way!</ThemedText>
        </View>

        <View style={styles.progressSection}>
          <ThemedText style={styles.sectionTitle}>Your Progress</ThemedText>
          <ProgressBar
            current={progress.total}
            total={totalItems}
            label="Overall Progress"
          />
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('/lessons')}
            activeOpacity={0.8}>
            <Ionicons name="book-outline" size={24} color="#FFFFFF" />
            <ThemedText style={styles.buttonText}>Learn Python</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('/exercises')}
            activeOpacity={0.8}>
            <Ionicons name="code-outline" size={24} color="#FFFFFF" />
            <ThemedText style={styles.buttonText}>Exercises</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('/quizzes')}
            activeOpacity={0.8}>
            <Ionicons name="help-circle-outline" size={24} color="#FFFFFF" />
            <ThemedText style={styles.buttonText}>Quizzes</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('/projects')}
            activeOpacity={0.8}>
            <Ionicons name="rocket-outline" size={24} color="#FFFFFF" />
            <ThemedText style={styles.buttonText}>Projects</ThemedText>
          </TouchableOpacity>
        </View>

        <View style={styles.continueSection}>
          <ThemedText style={styles.sectionTitle}>Continue Learning</ThemedText>
          <ThemedView style={styles.continueCard}>
            <ThemedText style={styles.continueText}>
              {progress.total === 0
                ? "Start your Python journey!"
                : `You've completed ${progress.total} items. Keep going!`}
            </ThemedText>
          </ThemedView>
        </View>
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
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1C1C1E',
    flex: 1,
  },
  settingsButton: {
    padding: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#7D7D7D',
  },
  progressSection: {
    padding: 16,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 16,
  },
  buttonsContainer: {
    padding: 16,
    gap: 12,
  },
  button: {
    backgroundColor: '#4A90E2',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  continueSection: {
    padding: 16,
    marginBottom: 32,
  },
  continueCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  continueText: {
    fontSize: 16,
    color: '#1C1C1E',
    textAlign: 'center',
  },
});

