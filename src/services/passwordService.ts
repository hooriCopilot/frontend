import api from '@/lib/axios';
import { PasswordEntry, CreatePasswordRequest, UpdatePasswordRequest, ApiResponse } from '@/types/api';

export class PasswordService {
  // Get all password entries for the current user
  static async getPasswords(): Promise<PasswordEntry[]> {
    const response = await api.get<ApiResponse<PasswordEntry[]>>('/api/passwords');
    
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    
    throw new Error(response.data.message || 'Failed to fetch passwords');
  }

  // Get a specific password entry by ID
  static async getPasswordById(id: string): Promise<PasswordEntry> {
    const response = await api.get<ApiResponse<PasswordEntry>>(`/api/passwords/${id}`);
    
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    
    throw new Error(response.data.message || 'Failed to fetch password');
  }

  // Create a new password entry
  static async createPassword(passwordData: CreatePasswordRequest): Promise<PasswordEntry> {
    const response = await api.post<ApiResponse<PasswordEntry>>('/api/passwords', passwordData);
    
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    
    throw new Error(response.data.message || 'Failed to create password');
  }

  // Update an existing password entry
  static async updatePassword(id: string, passwordData: Partial<CreatePasswordRequest>): Promise<PasswordEntry> {
    const response = await api.put<ApiResponse<PasswordEntry>>(`/api/passwords/${id}`, passwordData);
    
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    
    throw new Error(response.data.message || 'Failed to update password');
  }

  // Delete a password entry
  static async deletePassword(id: string): Promise<boolean> {
    const response = await api.delete<ApiResponse>(`/api/passwords/${id}`);
    
    if (response.data.success) {
      return true;
    }
    
    throw new Error(response.data.message || 'Failed to delete password');
  }

  // Search password entries
  static async searchPasswords(query: string): Promise<PasswordEntry[]> {
    const response = await api.get<ApiResponse<PasswordEntry[]>>('/api/passwords/search', {
      params: { q: query }
    });
    
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    
    throw new Error(response.data.message || 'Failed to search passwords');
  }
}