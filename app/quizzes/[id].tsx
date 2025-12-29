import React, { useState } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, View, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Ionicons } from '@expo/vector-icons';
import { quizzes } from '@/data/quizzes';
import { markQuizComplete } from '@/utils/storage';

export default function QuizDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const quiz = quizzes.find((q) => q.id === id);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);

  if (!quiz) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Quiz not found</ThemedText>
      </ThemedView>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const selectedAnswer = selectedAnswers[currentQuestion.id];

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion.id]: answerIndex,
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const finishQuiz = () => {
    let correct = 0;
    quiz.questions.forEach((question) => {
      if (selectedAnswers[question.id] === question.correctAnswer) {
        correct++;
      }
    });
    const score = Math.round((correct / quiz.questions.length) * 100);
    setShowResults(true);
    markQuizComplete(quiz.id, score);
  };

  const getQuestionResult = (questionId: string) => {
    const question = quiz.questions.find((q) => q.id === questionId);
    if (!question) return null;
    const selected = selectedAnswers[questionId];
    if (selected === undefined) return null;
    return selected === question.correctAnswer;
  };

  if (showResults) {
    let correct = 0;
    quiz.questions.forEach((question) => {
      if (selectedAnswers[question.id] === question.correctAnswer) {
        correct++;
      }
    });
    const score = Math.round((correct / quiz.questions.length) * 100);

    return (
      <ThemedView style={styles.container}>
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
              activeOpacity={0.7}>
              <Ionicons name="arrow-back" size={24} color="#1C1C1E" />
            </TouchableOpacity>
            <ThemedText style={styles.title}>Quiz Results</ThemedText>
          </View>

          <View style={styles.resultsContainer}>
            <View style={styles.scoreCircle}>
              <ThemedText style={styles.scoreText}>{score}%</ThemedText>
            </View>
            <ThemedText style={styles.resultsText}>
              You got {correct} out of {quiz.questions.length} questions correct!
            </ThemedText>

            <View style={styles.questionsReview}>
              {quiz.questions.map((question, index) => {
                const isCorrect = getQuestionResult(question.id);
                return (
                  <View key={question.id} style={styles.questionReviewItem}>
                    <View style={styles.questionReviewHeader}>
                      <ThemedText style={styles.questionReviewNumber}>
                        Question {index + 1}
                      </ThemedText>
                      {isCorrect ? (
                        <Ionicons name="checkmark-circle" size={24} color="#34C759" />
                      ) : (
                        <Ionicons name="close-circle" size={24} color="#FF3B30" />
                      )}
                    </View>
                    <ThemedText style={styles.questionReviewText}>
                      {question.question}
                    </ThemedText>
                    <ThemedText style={styles.correctAnswerText}>
                      Correct answer: {question.options[question.correctAnswer]}
                    </ThemedText>
                  </View>
                );
              })}
            </View>

            <TouchableOpacity
              style={styles.finishButton}
              onPress={() => router.push('/quizzes')}
              activeOpacity={0.8}>
              <ThemedText style={styles.finishButtonText}>Back to Quizzes</ThemedText>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </ThemedView>
    );
  }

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
          <ThemedText style={styles.title}>{quiz.title}</ThemedText>
        </View>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%` },
            ]}
          />
        </View>

        <View style={styles.questionContainer}>
          <ThemedText style={styles.questionNumber}>
            Question {currentQuestionIndex + 1} of {quiz.questions.length}
          </ThemedText>
          <ThemedText style={styles.questionText}>{currentQuestion.question}</ThemedText>

          <View style={styles.optionsContainer}>
            {currentQuestion.options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.option,
                  selectedAnswer === index && styles.optionSelected,
                ]}
                onPress={() => handleAnswerSelect(index)}
                activeOpacity={0.7}>
                <ThemedText
                  style={[
                    styles.optionText,
                    selectedAnswer === index && styles.optionTextSelected,
                  ]}>
                  {option}
                </ThemedText>
                {selectedAnswer === index && (
                  <Ionicons name="checkmark-circle" size={20} color="#4A90E2" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.navigation}>
          <TouchableOpacity
            style={[styles.navButton, currentQuestionIndex === 0 && styles.navButtonDisabled]}
            onPress={handlePrevious}
            disabled={currentQuestionIndex === 0}
            activeOpacity={0.7}>
            <Ionicons
              name="arrow-back"
              size={20}
              color={currentQuestionIndex === 0 ? '#7D7D7D' : '#FFFFFF'}
            />
            <ThemedText
              style={[
                styles.navButtonText,
                currentQuestionIndex === 0 && styles.navButtonTextDisabled,
              ]}>
              Previous
            </ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navButton}
            onPress={handleNext}
            activeOpacity={0.8}>
            <ThemedText style={styles.navButtonText}>
              {currentQuestionIndex === quiz.questions.length - 1 ? 'Finish' : 'Next'}
            </ThemedText>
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
  progressBar: {
    height: 4,
    backgroundColor: '#E5E5EA',
    marginHorizontal: 16,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4A90E2',
  },
  questionContainer: {
    padding: 16,
  },
  questionNumber: {
    fontSize: 14,
    color: '#7D7D7D',
    marginBottom: 8,
  },
  questionText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 24,
  },
  optionsContainer: {
    gap: 12,
  },
  option: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: '#E5E5EA',
  },
  optionSelected: {
    borderColor: '#4A90E2',
    backgroundColor: '#EAF4FF',
  },
  optionText: {
    fontSize: 16,
    color: '#1C1C1E',
    flex: 1,
  },
  optionTextSelected: {
    color: '#4A90E2',
    fontWeight: '600',
  },
  navigation: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    paddingBottom: 32,
  },
  navButton: {
    flex: 1,
    backgroundColor: '#4A90E2',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  navButtonDisabled: {
    backgroundColor: '#E5E5EA',
  },
  navButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  navButtonTextDisabled: {
    color: '#7D7D7D',
  },
  resultsContainer: {
    padding: 16,
    alignItems: 'center',
  },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#4A90E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  scoreText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  resultsText: {
    fontSize: 18,
    color: '#1C1C1E',
    marginBottom: 32,
    textAlign: 'center',
  },
  questionsReview: {
    width: '100%',
    gap: 16,
    marginBottom: 24,
  },
  questionReviewItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
  },
  questionReviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  questionReviewNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
  },
  questionReviewText: {
    fontSize: 16,
    color: '#1C1C1E',
    marginBottom: 8,
  },
  correctAnswerText: {
    fontSize: 14,
    color: '#34C759',
    fontWeight: '600',
  },
  finishButton: {
    backgroundColor: '#4A90E2',
    borderRadius: 12,
    padding: 16,
    width: '100%',
    alignItems: 'center',
  },
  finishButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

