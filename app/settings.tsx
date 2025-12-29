import React, { useState, useEffect } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, View, Alert, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Ionicons } from '@expo/vector-icons';
import { resetProgress, getOverallProgress } from '@/utils/storage';
import { lessons } from '@/data/lessons';
import { quizzes } from '@/data/quizzes';
import { exercises } from '@/data/exercises';
import { useTheme } from '@/contexts/ThemeContext';

export default function SettingsScreen() {
  const router = useRouter();
  const { theme, colors, toggleTheme } = useTheme();
  const [progress, setProgress] = useState({ lessons: 0, quizzes: 0, exercises: 0, total: 0 });

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    const prog = await getOverallProgress();
    setProgress(prog);
  };

  const handleResetProgress = () => {
    Alert.alert(
      'Reset Progress',
      'Are you sure you want to reset all your progress? This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await resetProgress();
            await loadProgress();
            Alert.alert('Success', 'Your progress has been reset.');
          },
        },
      ]
    );
  };

  const totalItems = lessons.length + quizzes.length + exercises.length;

  return (
    <ThemedView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.7}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <ThemedText style={[styles.title, { color: colors.text }]}>Settings</ThemedText>
        </View>

        <View style={styles.content}>
          {/* Appearance Section */}
          <View style={styles.section}>
            <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>
              Appearance
            </ThemedText>
            <View style={[styles.settingCard, { backgroundColor: colors.card }]}>
              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <View style={[styles.settingIconContainer, { backgroundColor: `${colors.primary}15` }]}>
                    <Ionicons name={theme === 'dark' ? 'moon' : 'sunny'} size={20} color={colors.primary} />
                  </View>
                  <View style={styles.settingText}>
                    <ThemedText style={[styles.settingTitle, { color: colors.text }]}>
                      Dark Mode
                    </ThemedText>
                    <ThemedText style={[styles.settingSubtitle, { color: colors.textSecondary }]}>
                      {theme === 'dark' ? 'Enabled' : 'Disabled'}
                    </ThemedText>
                  </View>
                </View>
                <Switch
                  value={theme === 'dark'}
                  onValueChange={toggleTheme}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={colors.backgroundSecondary}
                  ios_backgroundColor={colors.border}
                />
              </View>
            </View>
          </View>

          {/* Progress Section */}
          <View style={styles.section}>
            <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>Progress</ThemedText>
            <View style={[styles.statCard, { backgroundColor: colors.card }]}>
              <View style={[styles.statRow, { borderBottomColor: colors.border }]}>
                <ThemedText style={[styles.statLabel, { color: colors.text }]}>
                  Lessons Completed
                </ThemedText>
                <ThemedText style={[styles.statValue, { color: colors.primary }]}>
                  {progress.lessons} / {lessons.length}
                </ThemedText>
              </View>
              <View style={[styles.statRow, { borderBottomColor: colors.border }]}>
                <ThemedText style={[styles.statLabel, { color: colors.text }]}>
                  Quizzes Completed
                </ThemedText>
                <ThemedText style={[styles.statValue, { color: colors.primary }]}>
                  {progress.quizzes} / {quizzes.length}
                </ThemedText>
              </View>
              <View style={[styles.statRow, { borderBottomColor: colors.border }]}>
                <ThemedText style={[styles.statLabel, { color: colors.text }]}>
                  Exercises Completed
                </ThemedText>
                <ThemedText style={[styles.statValue, { color: colors.primary }]}>
                  {progress.exercises} / {exercises.length}
                </ThemedText>
              </View>
              <View style={[styles.statRow, styles.totalRow, { borderTopColor: colors.primary }]}>
                <ThemedText style={[styles.totalLabel, { color: colors.text }]}>
                  Total Progress
                </ThemedText>
                <ThemedText style={[styles.totalValue, { color: colors.primary }]}>
                  {progress.total} / {totalItems}
                </ThemedText>
              </View>
            </View>
          </View>

          {/* Actions Section */}
          <View style={styles.section}>
            <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>Actions</ThemedText>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.card }]}
              onPress={handleResetProgress}
              activeOpacity={0.7}>
              <View style={[styles.actionIconContainer, { backgroundColor: `${colors.error}15` }]}>
                <Ionicons name="refresh" size={20} color={colors.error} />
              </View>
              <ThemedText style={[styles.actionButtonText, { color: colors.error }]}>
                Reset All Progress
              </ThemedText>
              <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* About Section */}
          <View style={styles.section}>
            <ThemedText style={[styles.sectionTitle, { color: colors.text }]}>About</ThemedText>
            <View style={[styles.aboutCard, { backgroundColor: colors.card }]}>
              <ThemedText style={[styles.aboutTitle, { color: colors.text }]}>
                Pocket Python
              </ThemedText>
              <ThemedText style={[styles.aboutText, { color: colors.textSecondary }]}>
                A beginner-friendly mobile app for learning Python. All your progress is stored
                locally on your device.
              </ThemedText>
              <ThemedText style={[styles.versionText, { color: colors.textSecondary }]}>
                Version 1.0.0
              </ThemedText>
            </View>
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
  header: {
    padding: 16,
    paddingTop: 60,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    padding: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  settingCard: {
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 12,
  },
  statCard: {
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  totalRow: {
    borderBottomWidth: 0,
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 2,
  },
  statLabel: {
    fontSize: 16,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '600',
  },
  actionButton: {
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  aboutCard: {
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  aboutTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  aboutText: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  versionText: {
    fontSize: 12,
  },
});
