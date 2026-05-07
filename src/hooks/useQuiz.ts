import { useEffect, useState, useCallback } from 'react';
import { QuizState, QuestionStatus, Question } from '../types/quiz';
import { QUESTIONS } from '../data/questions';

const INITIAL_TIME = 180 * 60; // 180 minutes in seconds

export function useQuiz() {
  const [state, setState] = useState<QuizState>({
    questions: QUESTIONS,
    currentQuestionIndex: 0,
    userAnswers: {},
    status: QUESTIONS.reduce((acc, q) => ({ ...acc, [q.id]: QuestionStatus.NOT_VISITED }), {}),
    timeRemaining: INITIAL_TIME,
    isSubmitted: false,
  });

  const [hasStarted, setHasStarted] = useState(false);

  // Timer effect
  useEffect(() => {
    if (!hasStarted || state.isSubmitted || state.timeRemaining <= 0) return;

    const interval = setInterval(() => {
      setState(prev => {
        if (prev.timeRemaining <= 1) {
          clearInterval(interval);
          return { ...prev, timeRemaining: 0, isSubmitted: true };
        }
        return { ...prev, timeRemaining: prev.timeRemaining - 1 };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [hasStarted, state.isSubmitted, state.timeRemaining]);

  const startQuiz = useCallback(() => {
    setHasStarted(true);
  }, []);

  const selectQuestion = useCallback((index: number) => {
    setState(prev => {
      const q = prev.questions[index];
      const newStatus = { ...prev.status };
      
      // If we're visiting for the first time
      if (newStatus[q.id] === QuestionStatus.NOT_VISITED) {
        newStatus[q.id] = QuestionStatus.NOT_ANSWERED;
      }

      return {
        ...prev,
        currentQuestionIndex: index,
        status: newStatus
      };
    });
  }, []);

  const answerQuestion = useCallback((questionId: string, optionId: string) => {
    setState(prev => {
      const newAnswers = { ...prev.userAnswers, [questionId]: optionId };
      const newStatus = { ...prev.status };
      
      if (newStatus[questionId] === QuestionStatus.MARKED_FOR_REVIEW) {
        newStatus[questionId] = QuestionStatus.ANSWERED_AND_MARKED_FOR_REVIEW;
      } else if (newStatus[questionId] !== QuestionStatus.ANSWERED_AND_MARKED_FOR_REVIEW) {
        newStatus[questionId] = QuestionStatus.ANSWERED;
      }

      return {
        ...prev,
        userAnswers: newAnswers,
        status: newStatus
      };
    });
  }, []);

  const clearResponse = useCallback((questionId: string) => {
    setState(prev => {
      const newAnswers = { ...prev.userAnswers };
      delete newAnswers[questionId];
      const newStatus = { ...prev.status };
      
      if (newStatus[questionId] === QuestionStatus.ANSWERED_AND_MARKED_FOR_REVIEW) {
        newStatus[questionId] = QuestionStatus.MARKED_FOR_REVIEW;
      } else {
        newStatus[questionId] = QuestionStatus.NOT_ANSWERED;
      }

      return {
        ...prev,
        userAnswers: newAnswers,
        status: newStatus
      };
    });
  }, []);

  const markForReview = useCallback((questionId: string) => {
    setState(prev => {
      const newStatus = { ...prev.status };
      const isAnswered = !!prev.userAnswers[questionId];
      
      if (isAnswered) {
        newStatus[questionId] = QuestionStatus.ANSWERED_AND_MARKED_FOR_REVIEW;
      } else {
        newStatus[questionId] = QuestionStatus.MARKED_FOR_REVIEW;
      }

      return { ...prev, status: newStatus };
    });
  }, []);

  const submitQuiz = useCallback(() => {
    setState(prev => ({ ...prev, isSubmitted: true }));
  }, []);

  return {
    state,
    hasStarted,
    startQuiz,
    selectQuestion,
    answerQuestion,
    clearResponse,
    markForReview,
    submitQuiz,
  };
}
