import React from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Ionicons } from '@expo/vector-icons';
import { projects } from '@/data/projects';

export default function ProjectsTabScreen() {
  const router = useRouter();

  const projectCategories = [
    { id: 'all', name: 'All Projects', count: projects.length },
    { id: 'beginner', name: 'Beginner', count: 2 },
    { id: 'intermediate', name: 'Intermediate', count: 2 },
  ];

  return (
    <ThemedView style={styles.container} lightColor="#F5F7FA" darkColor="#F5F7FA">
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <ThemedText style={styles.title}>Projects</ThemedText>
            <ThemedText style={styles.subtitle}>
              Build real Python applications
            </ThemedText>
          </View>
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <View style={styles.infoIconContainer}>
            <Ionicons name="bulb" size={32} color="#FF9500" />
          </View>
          <View style={styles.infoContent}>
            <ThemedText style={styles.infoTitle}>Learn by Building</ThemedText>
            <ThemedText style={styles.infoText}>
              Practice your Python skills by building real projects. Each project
              includes step-by-step instructions and example code.
            </ThemedText>
          </View>
        </View>

        {/* Projects Grid */}
        <View style={styles.projectsSection}>
          <View style={styles.sectionHeader}>
            <ThemedText style={styles.sectionTitle}>
              Featured Projects ({projects.length})
            </ThemedText>
          </View>
          <View style={styles.projectsGrid}>
            {projects.map((project, index) => (
              <TouchableOpacity
                key={project.id}
                style={styles.projectCard}
                onPress={() => router.push(`/projects/${project.id}`)}
                activeOpacity={0.8}>
                <View style={styles.projectCardHeader}>
                  <View style={styles.projectIconContainer}>
                    <Ionicons
                      name="code-slash"
                      size={24}
                      color={getProjectColor(index)}
                    />
                  </View>
                  <View style={styles.projectNumberBadge}>
                    <ThemedText style={styles.projectNumber}>{index + 1}</ThemedText>
                  </View>
                </View>
                <ThemedText style={styles.projectTitle}>{project.title}</ThemedText>
                <ThemedText style={styles.projectDescription} numberOfLines={2}>
                  {project.description}
                </ThemedText>
                <View style={styles.projectFooter}>
                  <View style={styles.projectSteps}>
                    <Ionicons name="list" size={16} color="#7D7D7D" />
                    <ThemedText style={styles.projectStepsText}>
                      {project.steps.length} steps
                    </ThemedText>
                  </View>
                  <Ionicons name="arrow-forward-circle" size={24} color="#4A90E2" />
                </View>
                <View
                  style={[
                    styles.projectAccent,
                    { backgroundColor: getProjectColor(index) },
                  ]}
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Tips Card */}
        <View style={styles.tipsCard}>
          <Ionicons name="star" size={24} color="#FF9500" />
          <View style={styles.tipsContent}>
            <ThemedText style={styles.tipsTitle}>Pro Tip</ThemedText>
            <ThemedText style={styles.tipsText}>
              Don't just copy the code! Try to understand each step and modify it to
              make it your own. Experimentation is key to learning.
            </ThemedText>
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

function getProjectColor(index: number): string {
  const colors = ['#4A90E2', '#34C759', '#FF9500', '#AF52DE'];
  return colors[index % colors.length];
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
  infoCard: {
    backgroundColor: '#FFF4E6',
    marginHorizontal: 24,
    marginBottom: 24,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    gap: 16,
  },
  infoIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#1C1C1E',
    lineHeight: 20,
  },
  projectsSection: {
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
  projectsGrid: {
    gap: 16,
  },
  projectCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
    position: 'relative',
  },
  projectCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  projectIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F5F7FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  projectNumberBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E5E5EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  projectNumber: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1C1C1E',
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  projectDescription: {
    fontSize: 14,
    color: '#7D7D7D',
    lineHeight: 20,
    marginBottom: 16,
  },
  projectFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  projectSteps: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  projectStepsText: {
    fontSize: 12,
    color: '#7D7D7D',
  },
  projectAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  tipsCard: {
    backgroundColor: '#E8F5E9',
    marginHorizontal: 24,
    marginTop: 8,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    gap: 16,
  },
  tipsContent: {
    flex: 1,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  tipsText: {
    fontSize: 14,
    color: '#1C1C1E',
    lineHeight: 20,
  },
});

