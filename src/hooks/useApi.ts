import { useState, useCallback } from 'react';
import { ApiError } from '@/types/api';
import { useToast } from '@/hooks/use-toast';

interface UseApiOptions {
  showSuccessToast?: boolean;
  showErrorToast?: boolean;
  successMessage?: string;
}

interface UseApiReturn<T> {
  data: T | null;
  loading: boolean;
  error: ApiError | null;
  execute: (...args: any[]) => Promise<T | null>;
  reset: () => void;
}

export function useApi<T>(
  apiFunction: (...args: any[]) => Promise<T>,
  options: UseApiOptions = {}
): UseApiReturn<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const { toast } = useToast();

  const {
    showSuccessToast = false,
    showErrorToast = true,
    successMessage = 'Operation completed successfully',
  } = options;

  const execute = useCallback(
    async (...args: any[]): Promise<T | null> => {
      try {
        setLoading(true);
        setError(null);
        
        const result = await apiFunction(...args);
        setData(result);

        if (showSuccessToast) {
          toast({
            title: 'Success',
            description: successMessage,
          });
        }

        return result;
      } catch (err) {
        const apiError = err as ApiError;
        setError(apiError);

        if (showErrorToast) {
          toast({
            variant: 'destructive',
            title: 'Error',
            description: apiError.message || 'An unexpected error occurred',
          });
        }

        return null;
      } finally {
        setLoading(false);
      }
    },
    [apiFunction, showSuccessToast, showErrorToast, successMessage, toast]
  );

  const reset = useCallback(() => {
    setData(null);
    setLoading(false);
    setError(null);
  }, []);

  return {
    data,
    loading,
    error,
    execute,
    reset,
  };
}

// Specific hook for authentication operations
export function useAuth() {
  const { toast } = useToast();
  
  return {
    login: useApi((credentials: any) => import('@/services/authService').then(m => m.AuthService.login(credentials)), {
      showSuccessToast: true,
      successMessage: 'Login successful! Welcome back.',
    }),
    
    register: useApi((userData: any) => import('@/services/authService').then(m => m.AuthService.register(userData)), {
      showSuccessToast: true,
      successMessage: 'Account created successfully!',
    }),
    
    logout: useApi(() => import('@/services/authService').then(m => m.AuthService.logout()), {
      showSuccessToast: true,
      successMessage: 'Logged out successfully',
    }),
  };
}

// Hook for password management
export function usePasswords() {
  return {
    getPasswords: useApi(() => import('@/services/passwordService').then(m => m.PasswordService.getPasswords())),
    
    createPassword: useApi((data: any) => import('@/services/passwordService').then(m => m.PasswordService.createPassword(data)), {
      showSuccessToast: true,
      successMessage: 'Password entry created successfully',
    }),
    
    updatePassword: useApi((id: string, data: any) => import('@/services/passwordService').then(m => m.PasswordService.updatePassword(id, data)), {
      showSuccessToast: true,
      successMessage: 'Password entry updated successfully',
    }),
    
    deletePassword: useApi((id: string) => import('@/services/passwordService').then(m => m.PasswordService.deletePassword(id)), {
      showSuccessToast: true,
      successMessage: 'Password entry deleted successfully',
    }),
  };
}