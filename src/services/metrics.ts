import type { MetricCard, ChartDataPoint } from '@/types';

export async function fetchMetrics(): Promise<MetricCard[]> {
  await new Promise((r) => setTimeout(r, 300));
  return [
    { id: '1', title: 'Active Users', value: 1240, trend: 12.5, unit: '' },
    { id: '2', title: 'Revenue', value: 48290, trend: -2.1, unit: 'USD' },
    { id: '3', title: 'Sessions', value: 8932, trend: 8.3, unit: '' },
  ];
}

export async function fetchChartData(): Promise<ChartDataPoint[]> {
  await new Promise((r) => setTimeout(r, 200));
  return [
    { label: 'Mon', value: 120 },
    { label: 'Tue', value: 190 },
    { label: 'Wed', value: 150 },
    { label: 'Thu', value: 210 },
    { label: 'Fri', value: 180 },
    { label: 'Sat', value: 240 },
    { label: 'Sun', value: 170 },
  ];
}
