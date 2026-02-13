import { Card } from '@/components/Card';
import { formatNumber, formatPercent } from '@/utils/format';
import type { MetricCard as MetricCardType } from '@/types';

export interface MetricCardProps {
  metric: MetricCardType;
}

export function MetricCard({ metric }: MetricCardProps) {
  const displayValue =
    typeof metric.value === 'number'
      ? formatNumber(metric.value)
      : metric.value;
  const suffix = metric.unit ? ` ${metric.unit}` : '';
  return (
    <Card>
      <p className="text-sm text-[var(--color-muted)]">{metric.title}</p>
      <p className="mt-1 text-2xl font-semibold">
        {displayValue}
        {suffix}
      </p>
      {metric.trend !== undefined && (
        <p
          className={`mt-1 text-sm ${metric.trend >= 0 ? 'text-green-400' : 'text-red-400'}`}
        >
          {formatPercent(metric.trend)}
        </p>
      )}
    </Card>
  );
}
