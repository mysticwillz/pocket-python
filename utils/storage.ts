import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  COMPLETED_LESSONS: 'completed_lessons',
  COMPLETED_QUIZZES: 'completed_quizzes',
  COMPLETED_EXERCISES: 'completed_exercises',
  QUIZ_SCORES: 'quiz_scores',
  EXERCISE_ATTEMPTS: 'exercise_attempts',
} as const;

// Lessons
export async function getCompletedLessons(): Promise<string[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.COMPLETED_LESSONS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting completed lessons:', error);
    return [];
  }
}

export async function markLessonComplete(lessonId: string): Promise<void> {
  try {
    const completed = await getCompletedLessons();
    if (!completed.includes(lessonId)) {
      completed.push(lessonId);
      await AsyncStorage.setItem(STORAGE_KEYS.COMPLETED_LESSONS, JSON.stringify(completed));
    }
  } catch (error) {
    console.error('Error marking lesson complete:', error);
  }
}

export async function isLessonComplete(lessonId: string): Promise<boolean> {
  const completed = await getCompletedLessons();
  return completed.includes(lessonId);
}

// Quizzes
export async function getCompletedQuizzes(): Promise<string[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.COMPLETED_QUIZZES);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting completed quizzes:', error);
    return [];
  }
}

export async function markQuizComplete(quizId: string, score: number): Promise<void> {
  try {
    const completed = await getCompletedQuizzes();
    if (!completed.includes(quizId)) {
      completed.push(quizId);
      await AsyncStorage.setItem(STORAGE_KEYS.COMPLETED_QUIZZES, JSON.stringify(completed));
    }
    const scores = await getQuizScores();
    scores[quizId] = score;
    await AsyncStorage.setItem(STORAGE_KEYS.QUIZ_SCORES, JSON.stringify(scores));
  } catch (error) {
    console.error('Error marking quiz complete:', error);
  }
}

export async function getQuizScores(): Promise<Record<string, number>> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.QUIZ_SCORES);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error getting quiz scores:', error);
    return {};
  }
}

export async function getQuizScore(quizId: string): Promise<number | null> {
  const scores = await getQuizScores();
  return scores[quizId] ?? null;
}

// Exercises
export async function getCompletedExercises(): Promise<string[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.COMPLETED_EXERCISES);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting completed exercises:', error);
    return [];
  }
}

export async function markExerciseComplete(exerciseId: string): Promise<void> {
  try {
    const completed = await getCompletedExercises();
    if (!completed.includes(exerciseId)) {
      completed.push(exerciseId);
      await AsyncStorage.setItem(STORAGE_KEYS.COMPLETED_EXERCISES, JSON.stringify(completed));
    }
  } catch (error) {
    console.error('Error marking exercise complete:', error);
  }
}

export async function isExerciseComplete(exerciseId: string): Promise<boolean> {
  const completed = await getCompletedExercises();
  return completed.includes(exerciseId);
}

// Progress calculation
export async function getOverallProgress(): Promise<{
  lessons: number;
  quizzes: number;
  exercises: number;
  total: number;
}> {
  const [completedLessons, completedQuizzes, completedExercises] = await Promise.all([
    getCompletedLessons(),
    getCompletedQuizzes(),
    getCompletedExercises(),
  ]);

  return {
    lessons: completedLessons.length,
    quizzes: completedQuizzes.length,
    exercises: completedExercises.length,
    total: completedLessons.length + completedQuizzes.length + completedExercises.length,
  };
}

// Reset all progress
export async function resetProgress(): Promise<void> {
  try {
    await Promise.all([
      AsyncStorage.removeItem(STORAGE_KEYS.COMPLETED_LESSONS),
      AsyncStorage.removeItem(STORAGE_KEYS.COMPLETED_QUIZZES),
      AsyncStorage.removeItem(STORAGE_KEYS.COMPLETED_EXERCISES),
      AsyncStorage.removeItem(STORAGE_KEYS.QUIZ_SCORES),
      AsyncStorage.removeItem(STORAGE_KEYS.EXERCISE_ATTEMPTS),
    ]);
  } catch (error) {
    console.error('Error resetting progress:', error);
  }
}

