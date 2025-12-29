import React, { useEffect, useState } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { CodeBlock } from '@/components/CodeBlock';
import { Ionicons } from '@expo/vector-icons';
import { lessons } from '@/data/lessons';
import { markLessonComplete, isLessonComplete } from '@/utils/storage';

export default function LessonDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [completed, setCompleted] = useState(false);
  const lesson = lessons.find((l) => l.id === id);

  useEffect(() => {
    if (lesson) {
      checkCompletion();
    }
  }, [id, lesson]);

  const checkCompletion = async () => {
    if (lesson) {
      const isComplete = await isLessonComplete(lesson.id);
      setCompleted(isComplete);
    }
  };

  const handleComplete = async () => {
    if (lesson) {
      await markLessonComplete(lesson.id);
      setCompleted(true);
    }
  };

  const handleNext = () => {
    if (lesson) {
      const currentIndex = lessons.findIndex((l) => l.id === lesson.id);
      if (currentIndex < lessons.length - 1) {
        router.push(`/lessons/${lessons[currentIndex + 1].id}`);
      } else {
        router.push('/lessons');
      }
    }
  };

  if (!lesson) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Lesson not found</ThemedText>
      </ThemedView>
    );
  }

  // Simple markdown parser for content
  const renderContent = (content: string) => {
    const lines = content.split('\n');
    const elements: React.ReactNode[] = [];
    let currentCodeBlock = '';
    let inCodeBlock = false;

    lines.forEach((line, index) => {
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          // End code block
          elements.push(
            <CodeBlock key={`code-${index}`} code={currentCodeBlock.trim()} />
          );
          currentCodeBlock = '';
          inCodeBlock = false;
        } else {
          // Start code block
          inCodeBlock = true;
        }
        return;
      }

      if (inCodeBlock) {
        currentCodeBlock += line + '\n';
        return;
      }

      if (line.startsWith('# ')) {
        elements.push(
          <ThemedText key={index} style={styles.h1}>
            {line.substring(2)}
          </ThemedText>
        );
      } else if (line.startsWith('## ')) {
        elements.push(
          <ThemedText key={index} style={styles.h2}>
            {line.substring(3)}
          </ThemedText>
        );
      } else if (line.startsWith('### ')) {
        elements.push(
          <ThemedText key={index} style={styles.h3}>
            {line.substring(4)}
          </ThemedText>
        );
      } else if (line.startsWith('- ')) {
        elements.push(
          <ThemedText key={index} style={styles.listItem}>
            • {line.substring(2)}
          </ThemedText>
        );
      } else if (line.trim() === '') {
        elements.push(<View key={index} style={styles.spacer} />);
      } else if (line.trim()) {
        elements.push(
          <ThemedText key={index} style={styles.paragraph}>
            {line}
          </ThemedText>
        );
      }
    });

    return elements;
  };

  return (
    <ThemedView style={styles.container} lightColor="#EAF4FF" darkColor="#EAF4FF">
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.7}>
            <Ionicons name="arrow-back" size={24} color="#1C1C1E" />
          </TouchableOpacity>
          <ThemedText style={styles.title}>{lesson.title}</ThemedText>
        </View>

        <View style={styles.content}>
          {renderContent(lesson.content)}
        </View>

        <View style={styles.actions}>
          {!completed && (
            <TouchableOpacity
              style={styles.completeButton}
              onPress={handleComplete}
              activeOpacity={0.8}>
              <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
              <ThemedText style={styles.completeButtonText}>Mark as Complete</ThemedText>
            </TouchableOpacity>
          )}

          {completed && (
            <View style={styles.completedBadge}>
              <Ionicons name="checkmark-circle" size={20} color="#34C759" />
              <ThemedText style={styles.completedText}>Completed</ThemedText>
            </View>
          )}

          <TouchableOpacity
            style={styles.nextButton}
            onPress={handleNext}
            activeOpacity={0.8}>
            <ThemedText style={styles.nextButtonText}>Next Lesson</ThemedText>
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          </TouchableOpacity>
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
    color: '#1C1C1E',
    flex: 1,
  },
  content: {
    padding: 16,
  },
  h1: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1C1C1E',
    marginTop: 16,
    marginBottom: 8,
  },
  h2: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1C1C1E',
    marginTop: 16,
    marginBottom: 8,
  },
  h3: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginTop: 12,
    marginBottom: 6,
  },
  paragraph: {
    fontSize: 16,
    color: '#1C1C1E',
    lineHeight: 24,
    marginBottom: 8,
  },
  listItem: {
    fontSize: 16,
    color: '#1C1C1E',
    lineHeight: 24,
    marginBottom: 4,
    marginLeft: 8,
  },
  spacer: {
    height: 8,
  },
  actions: {
    padding: 16,
    gap: 12,
    paddingBottom: 32,
  },
  completeButton: {
    backgroundColor: '#34C759',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  completeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  completedBadge: {
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  completedText: {
    color: '#34C759',
    fontSize: 16,
    fontWeight: '600',
  },
  nextButton: {
    backgroundColor: '#4A90E2',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

