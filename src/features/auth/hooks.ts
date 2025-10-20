import { useState } from 'react';
import { login } from './api';
import { LoginPayload, LoginResponse } from './types';

export function useLogin() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (payload: LoginPayload): Promise<LoginResponse | null> => {
    setLoading(true);
    setError(null);
    try {
      const response = await login(payload);
      return response;
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erro ao fazer login');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { handleLogin, loading, error };
}