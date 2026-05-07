export enum QuestionStatus {
  NOT_VISITED = 'not-visited',
  NOT_ANSWERED = 'not-answered',
  ANSWERED = 'answered',
  MARKED_FOR_REVIEW = 'marked-for-review',
  ANSWERED_AND_MARKED_FOR_REVIEW = 'answered-and-marked',
}

export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  text: string;
  options: Option[];
  correctOptionId: string;
  explanation: string;
  unit: string;
}

export interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  userAnswers: Record<string, string>; // questionId -> optionId
  status: Record<string, QuestionStatus>;
  timeRemaining: number; // in seconds
  isSubmitted: boolean;
}
