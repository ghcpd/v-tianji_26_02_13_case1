import type { ApiResponse, ApiError } from '@/types';

const BASE_URL = '/api';

async function handleResponse<T>(res: Response): Promise<ApiResponse<T>> {
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err: ApiError = {
      code: json.code ?? 'UNKNOWN',
      message: json.message ?? res.statusText,
      statusCode: res.status,
    };
    throw err;
  }
  return { data: json as T, status: res.status };
}

export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<ApiResponse<T>> {
  const res = await fetch(`${BASE_URL}${path}`, { signal });
  return handleResponse<T>(res);
}

export async function apiPost<T>(path: string, body: unknown, signal?: AbortSignal): Promise<ApiResponse<T>> {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });
  return handleResponse<T>(res);
}
