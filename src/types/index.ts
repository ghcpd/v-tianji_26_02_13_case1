export interface MetricCard {
  id: string;
  title: string;
  value: string | number;
  trend?: number;
  unit?: string;
}

export interface ChartDataPoint {
  label: string;
  value: number;
  timestamp?: number;
}

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export type ThemeMode = 'light' | 'dark' | 'system';

export type { FetchOptions, ApiError } from './api';
