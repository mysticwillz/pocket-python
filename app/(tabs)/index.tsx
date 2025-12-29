import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ProgressBar } from '@/components/ProgressBar';
import { Ionicons } from '@expo/vector-icons';
import { getOverallProgress } from '@/utils/storage';
import { lessons } from '@/data/lessons';
import { quizzes } from '@/data/quizzes';
import { exercises } from '@/data/exercises';
import { useTheme } from '@/contexts/ThemeContext';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [progress, setProgress] = useState({
    lessons: 0,
    quizzes: 0,
    exercises: 0,
    total: 0,
  });

  useEffect(() => {
    loadProgress();
    const interval = setInterval(loadProgress, 1000);
    return () => clearInterval(interval);
  }, []);

  const loadProgress = async () => {
    const prog = await getOverallProgress();
    setProgress(prog);
  };

  const totalItems = lessons.length + quizzes.length + exercises.length;
  const progressPercentage = totalItems > 0 ? (progress.total / totalItems) * 100 : 0;

  const quickActions = [
    {
      id: 'lessons',
      title: 'Lessons',
      icon: 'book',
      color: '#4A90E2',
      gradient: ['#4A90E2', '#357ABD'],
      route: '/lessons',
      count: lessons.length,
      completed: progress.lessons,
    },
    {
      id: 'exercises',
      title: 'Exercises',
      icon: 'code',
      color: '#34C759',
      gradient: ['#34C759', '#28A745'],
      route: '/exercises',
      count: exercises.length,
      completed: progress.exercises,
    },
    {
      id: 'quizzes',
      title: 'Quizzes',
      icon: 'help-circle',
      color: '#FF9500',
      gradient: ['#FF9500', '#E6850E'],
      route: '/quizzes',
      count: quizzes.length,
      completed: progress.quizzes,
    },
    {
      id: 'projects',
      title: 'Projects',
      icon: 'rocket',
      color: '#AF52DE',
      gradient: ['#AF52DE', '#9B47C7'],
      route: '/projects',
      count: 4,
      completed: 0,
    },
  ];

  return (
    <ThemedView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <ThemedText style={[styles.greeting, { color: colors.textSecondary }]}>
                Welcome back! 👋
              </ThemedText>
              <ThemedText style={[styles.title, { color: colors.text }]}>
                Pocket Python
              </ThemedText>
            </View>
            <TouchableOpacity
              style={styles.settingsButton}
              onPress={() => router.push('/settings')}
              activeOpacity={0.7}>
              <View style={[styles.settingsIconContainer, { backgroundColor: colors.card }]}>
                <Ionicons name="settings-outline" size={20} color={colors.primary} />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Progress Card */}
        <View style={[styles.progressCard, { backgroundColor: colors.card }]}>
          <View style={styles.progressHeader}>
            <View>
              <ThemedText style={[styles.progressLabel, { color: colors.textSecondary }]}>
                Your Progress
              </ThemedText>
              <ThemedText style={[styles.progressPercentage, { color: colors.text }]}>
                {Math.round(progressPercentage)}%
              </ThemedText>
            </View>
            <View style={[styles.progressCircle, { backgroundColor: `${colors.warning}15` }]}>
              <Ionicons name="trophy" size={32} color={colors.warning} />
            </View>
          </View>
          <ProgressBar
            current={progress.total}
            total={totalItems}
            label=""
          />
          <View style={[styles.progressStats, { borderTopColor: colors.border }]}>
            <View style={styles.statItem}>
              <ThemedText style={[styles.statNumber, { color: colors.primary }]}>
                {progress.lessons}
              </ThemedText>
              <ThemedText style={[styles.statLabel, { color: colors.textSecondary }]}>
                Lessons
              </ThemedText>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
            <View style={styles.statItem}>
              <ThemedText style={[styles.statNumber, { color: colors.primary }]}>
                {progress.exercises}
              </ThemedText>
              <ThemedText style={[styles.statLabel, { color: colors.textSecondary }]}>
                Exercises
              </ThemedText>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
            <View style={styles.statItem}>
              <ThemedText style={[styles.statNumber, { color: colors.primary }]}>
                {progress.quizzes}
              </ThemedText>
              <ThemedText style={[styles.statLabel, { color: colors.textSecondary }]}>
                Quizzes
              </ThemedText>
            </View>
          </View>
        </View>

        {/* Quick Actions Grid */}
        <View style={styles.quickActionsSection}>
          <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
            Get Started
          </ThemedText>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={[
                  styles.quickActionCard,
                  { borderLeftColor: action.color, backgroundColor: colors.card },
                ]}
                onPress={() => router.push(action.route)}
                activeOpacity={0.8}>
                <View style={styles.quickActionContent}>
                  <View style={[styles.quickActionIcon, { backgroundColor: `${action.color}15` }]}>
                    <Ionicons name={action.icon as any} size={24} color={action.color} />
                  </View>
                  <View style={styles.quickActionText}>
                    <ThemedText style={[styles.quickActionTitle, { color: colors.text }]}>
                      {action.title}
                    </ThemedText>
                    <ThemedText style={[styles.quickActionSubtitle, { color: colors.textSecondary }]}>
                      {action.completed}/{action.count} completed
                    </ThemedText>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                </View>
                {action.completed > 0 && (
                  <View style={[styles.quickActionProgress, { backgroundColor: colors.border }]}>
                    <View
                      style={[
                        styles.quickActionProgressBar,
                        {
                          width: `${(action.completed / action.count) * 100}%`,
                          backgroundColor: action.color,
                        },
                      ]}
                    />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Continue Learning */}
        {progress.total > 0 && (
          <View style={styles.continueSection}>
            <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
              Continue Learning
            </ThemedText>
            <View style={[styles.continueCard, { backgroundColor: colors.card }]}>
              <View style={styles.continueContent}>
                <Ionicons name="play-circle" size={48} color={colors.primary} />
                <View style={styles.continueText}>
                  <ThemedText style={[styles.continueTitle, { color: colors.text }]}>
                    Keep Going! 🚀
                  </ThemedText>
                  <ThemedText style={[styles.continueSubtitle, { color: colors.textSecondary }]}>
                    You've completed {progress.total} items. You're doing great!
                  </ThemedText>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Motivational Message */}
        <View style={[styles.motivationCard, { backgroundColor: `${colors.warning}15` }]}>
          <Ionicons name="bulb" size={32} color={colors.warning} />
          <ThemedText style={[styles.motivationText, { color: colors.text }]}>
            {progress.total === 0
              ? 'Start your Python journey today! Every expert was once a beginner.'
              : 'Consistency is key! Keep practicing daily to master Python.'}
          </ThemedText>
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
  headerTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  greeting: {
    fontSize: 16,
    color: '#7D7D7D',
    marginBottom: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  settingsButton: {
    padding: 8,
  },
  settingsIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  progressCard: {
    marginHorizontal: 24,
    marginBottom: 24,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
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
  progressCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFF4E6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressStats: {
    flexDirection: 'row',
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#7D7D7D',
  },
  statDivider: {
    width: 1,
    marginHorizontal: 16,
  },
  quickActionsSection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginBottom: 16,
  },
  quickActionsGrid: {
    gap: 12,
  },
  quickActionCard: {
    borderRadius: 16,
    borderLeftWidth: 4,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  quickActionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionText: {
    flex: 1,
  },
  quickActionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  quickActionSubtitle: {
    fontSize: 12,
    color: '#7D7D7D',
  },
  quickActionProgress: {
    height: 3,
    borderRadius: 2,
    marginTop: 12,
    overflow: 'hidden',
  },
  quickActionProgressBar: {
    height: '100%',
    borderRadius: 2,
  },
  continueSection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  continueCard: {
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  continueContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  continueText: {
    flex: 1,
  },
  continueTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  continueSubtitle: {
    fontSize: 14,
    color: '#7D7D7D',
    lineHeight: 20,
  },
  motivationCard: {
    backgroundColor: '#FFF4E6',
    marginHorizontal: 24,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  motivationText: {
    flex: 1,
    fontSize: 14,
    color: '#1C1C1E',
    lineHeight: 20,
    fontStyle: 'italic',
  },
});
