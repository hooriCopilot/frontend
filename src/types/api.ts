// API Types for Backend Integration
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
  token?: string;
}

export interface PasswordEntry {
  id: string;
  userId: string;
  title: string;
  username?: string;
  password: string;
  url?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePasswordRequest {
  title: string;
  username?: string;
  password: string;
  url?: string;
  notes?: string;
}

export interface UpdatePasswordRequest extends Partial<CreatePasswordRequest> {
  id: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
}

export interface ApiError {
  success: false;
  message: string;
  errors?: string[];
}

export interface QuizSubmission {
  answers: Record<string, string>;
  completedAt: string;
}

export interface CareerResult {
  title: string;
  match: number;
  description: string;
  skills: string[];
  resources: Array<{
    title: string;
    url: string;
    type: 'course' | 'article' | 'video' | 'book';
  }>;
}

export interface QuizResultResponse extends ApiResponse<CareerResult[]> {}