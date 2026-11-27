export function clampPercentage(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function stepSliderPercentage(current: number, key: string, shiftKey = false): number | null {
  const delta = shiftKey ? 10 : 2;
  switch (key) {
    case 'ArrowLeft':
    case 'ArrowDown':
      return clampPercentage(current - delta);
    case 'ArrowRight':
    case 'ArrowUp':
      return clampPercentage(current + delta);
    case 'Home':
      return 0;
    case 'End':
      return 100;
    default:
      return null;
  }
}

export function percentageFromPointer(clientX: number, left: number, width: number): number {
  if (width <= 0) return 50;
  return clampPercentage(((clientX - left) / width) * 100);
}
