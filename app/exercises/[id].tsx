import React, { useState } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, View, TextInput, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { CodeBlock } from '@/components/CodeBlock';
import { Ionicons } from '@expo/vector-icons';
import { exercises } from '@/data/exercises';
import { markExerciseComplete } from '@/utils/storage';

export default function ExerciseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const exercise = exercises.find((e) => e.id === id);
  const [code, setCode] = useState('');
  const [output, setOutput] = useState<string | null>(null);
  const [showExpected, setShowExpected] = useState(false);

  if (!exercise) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Exercise not found</ThemedText>
      </ThemedView>
    );
  }

  const handleRun = () => {
    if (!code.trim()) {
      Alert.alert('Error', 'Please write some code first!');
      return;
    }

    // Simulated code execution
    // In a real app, this would execute Python code
    // For MVP, we'll just show a simulated output
    const simulatedOutput = simulateCodeExecution(code, exercise);
    setOutput(simulatedOutput);
  };

  const simulateCodeExecution = (userCode: string, exercise: any): string => {
    // Very basic simulation - just return a message
    // In a real implementation, this would parse and execute Python code
    return `Code executed successfully!\n\nYour output will appear here.\n\nNote: This is a simulated output. In a real Python environment, your code would be executed.`;
  };

  const handleCheck = async () => {
    if (!code.trim()) {
      Alert.alert('Error', 'Please write some code first!');
      return;
    }

    // Simple check - in a real app, this would validate the code
    Alert.alert(
      'Exercise Complete!',
      'Great job! You\'ve completed this exercise.',
      [
        {
          text: 'OK',
          onPress: async () => {
            await markExerciseComplete(exercise.id);
            router.back();
          },
        },
      ]
    );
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
          <ThemedText style={styles.title}>{exercise.title}</ThemedText>
        </View>

        <View style={styles.content}>
          <ThemedText style={styles.sectionTitle}>Description</ThemedText>
          <ThemedText style={styles.description}>{exercise.description}</ThemedText>

          {exercise.hint && (
            <View style={styles.hintContainer}>
              <ThemedText style={styles.hintTitle}>💡 Hint</ThemedText>
              <ThemedText style={styles.hintText}>{exercise.hint}</ThemedText>
            </View>
          )}

          <ThemedText style={styles.sectionTitle}>Your Code</ThemedText>
          <View style={styles.codeInputContainer}>
            <TextInput
              style={styles.codeInput}
              value={code}
              onChangeText={setCode}
              placeholder="Write your Python code here..."
              placeholderTextColor="#7D7D7D"
              multiline
              textAlignVertical="top"
            />
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.runButton} onPress={handleRun} activeOpacity={0.8}>
              <Ionicons name="play-circle" size={20} color="#FFFFFF" />
              <ThemedText style={styles.runButtonText}>Run Code</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.checkButton}
              onPress={handleCheck}
              activeOpacity={0.8}>
              <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
              <ThemedText style={styles.checkButtonText}>Check Answer</ThemedText>
            </TouchableOpacity>
          </View>

          {output && (
            <View style={styles.outputContainer}>
              <ThemedText style={styles.sectionTitle}>Output</ThemedText>
              <CodeBlock code={output} />
            </View>
          )}

          <TouchableOpacity
            style={styles.expectedButton}
            onPress={() => setShowExpected(!showExpected)}
            activeOpacity={0.7}>
            <ThemedText style={styles.expectedButtonText}>
              {showExpected ? 'Hide' : 'Show'} Expected Output
            </ThemedText>
            <Ionicons
              name={showExpected ? 'chevron-up' : 'chevron-down'}
              size={20}
              color="#4A90E2"
            />
          </TouchableOpacity>

          {showExpected && (
            <View style={styles.expectedContainer}>
              <ThemedText style={styles.sectionTitle}>Expected Output</ThemedText>
              <ThemedText style={styles.expectedText}>{exercise.expectedOutput}</ThemedText>
            </View>
          )}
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
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1E',
    marginTop: 16,
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#1C1C1E',
    lineHeight: 24,
    marginBottom: 16,
  },
  hintContainer: {
    backgroundColor: '#FFF9E6',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FFD700',
  },
  hintTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 8,
  },
  hintText: {
    fontSize: 14,
    color: '#1C1C1E',
    lineHeight: 20,
  },
  codeInputContainer: {
    backgroundColor: '#1C1C1E',
    borderRadius: 8,
    marginBottom: 16,
    minHeight: 200,
  },
  codeInput: {
    color: '#FFFFFF',
    fontFamily: 'monospace',
    fontSize: 14,
    padding: 16,
    minHeight: 200,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  runButton: {
    flex: 1,
    backgroundColor: '#4A90E2',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  runButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  checkButton: {
    flex: 1,
    backgroundColor: '#34C759',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  checkButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  outputContainer: {
    marginBottom: 16,
  },
  expectedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    gap: 8,
    marginBottom: 8,
  },
  expectedButtonText: {
    fontSize: 16,
    color: '#4A90E2',
    fontWeight: '600',
  },
  expectedContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  expectedText: {
    fontSize: 14,
    color: '#1C1C1E',
    fontFamily: 'monospace',
    lineHeight: 20,
  },
});

