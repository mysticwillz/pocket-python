import React from 'react';
import { StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { projects } from '@/data/projects';

export default function ProjectsListScreen() {
  const router = useRouter();

  return (
    <ThemedView style={styles.container} lightColor="#EAF4FF" darkColor="#EAF4FF">
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.header}>
          <ThemedText style={styles.title}>Python Projects</ThemedText>
          <ThemedText style={styles.subtitle}>
            Build real projects with Python
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.listContainer}>
          {projects.map((project) => (
            <TouchableOpacity
              key={project.id}
              style={styles.projectCard}
              onPress={() => router.push(`/projects/${project.id}`)}
              activeOpacity={0.7}>
              <ThemedView style={styles.cardContent}>
                <ThemedText style={styles.projectTitle}>{project.title}</ThemedText>
                <ThemedText style={styles.projectDescription} numberOfLines={2}>
                  {project.description}
                </ThemedText>
              </ThemedView>
            </TouchableOpacity>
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
  projectCard: {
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
  },
});

