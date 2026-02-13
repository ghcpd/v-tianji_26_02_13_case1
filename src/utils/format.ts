export function formatNumber(value: number, decimals = 0): string {
  return value.toLocaleString(undefined, { maximumFractionDigits: decimals });
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(decimals)}%`;
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString();
}
