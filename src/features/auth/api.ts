import { HttpService } from '@/services/http/http-service';
import { LoginPayload, LoginResponse } from './types';

const http = new HttpService(process.env.SYSTEM_API_URL as string);

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  return http.post<LoginResponse>('/auth/login', payload);
}