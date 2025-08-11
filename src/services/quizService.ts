import api from '@/lib/axios';
import { QuizSubmission, QuizResultResponse, CareerResult } from '@/types/api';

export class QuizService {
  // Submit quiz answers and get career recommendations
  static async submitQuiz(answers: Record<string, string>): Promise<CareerResult[]> {
    const submission: QuizSubmission = {
      answers,
      completedAt: new Date().toISOString(),
    };

    const response = await api.post<QuizResultResponse>('/api/quiz/submit', submission);
    
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    
    throw new Error(response.data.message || 'Failed to process quiz results');
  }

  // Get user's quiz history
  static async getQuizHistory(): Promise<QuizSubmission[]> {
    const response = await api.get<{ success: boolean; data: QuizSubmission[] }>('/api/quiz/history');
    
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    
    throw new Error('Failed to fetch quiz history');
  }

  // Get specific quiz result by ID
  static async getQuizResult(resultId: string): Promise<CareerResult[]> {
    const response = await api.get<QuizResultResponse>(`/api/quiz/results/${resultId}`);
    
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    
    throw new Error('Failed to fetch quiz result');
  }
}