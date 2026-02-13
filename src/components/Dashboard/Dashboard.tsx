import { useState, useEffect } from 'react';
import { MetricCard } from '@/components/MetricCard';
import { Card } from '@/components/Card';
import { fetchMetrics, fetchChartData } from '@/services/metrics';
import type { MetricCard as MetricCardType, ChartDataPoint } from '@/types';

export function Dashboard() {
  const [metrics, setMetrics] = useState<MetricCardType[]>([]);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);

  useEffect(() => {
    fetchMetrics().then(setMetrics);
    fetchChartData().then(setChartData);
  }, []);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {metrics.map((m) => (
          <MetricCard key={m.id} metric={m} />
        ))}
      </section>
      <section>
        <Card>
          <h2 className="mb-4 text-lg font-semibold">Weekly Activity</h2>
          <div className="flex items-end gap-2" style={{ minHeight: 120 }}>
            {chartData.map((d) => (
              <div
                key={d.label}
                className="flex-1 rounded-t bg-[var(--color-accent)] opacity-80"
                style={{ height: `${(d.value / 250) * 100}%` }}
                title={`${d.label}: ${d.value}`}
              />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-sm text-[var(--color-muted)]">
            {chartData.map((d) => (
              <span key={d.label}>{d.label}</span>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
