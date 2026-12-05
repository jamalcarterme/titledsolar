import { env } from '@/config/env';

export class ApiError extends Error {
  constructor(message: string, public status = 0) { super(message); }
}

export async function http<T>(path: string, init: RequestInit = {}): Promise<T> {
  const isForm = init.body instanceof FormData;
  const res = await fetch(`${env.apiUrl}${path}`, {
    credentials: 'include', // expects an httpOnly session cookie from the backend
    ...init,
    headers: { ...(isForm ? {} : { 'Content-Type': 'application/json' }), ...init.headers },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    if (res.status === 401 && path !== '/auth/login') window.dispatchEvent(new Event('titled:unauthorized'));
    throw new ApiError(body?.message ?? `Request failed (${res.status})`, res.status);
  }
  return (res.status === 204 ? undefined : await res.json()) as T;
}
