export function getWeekProgress(weekId: number): boolean[] {
  if (typeof window === 'undefined') return [];
  try {
    const saved = localStorage.getItem(`progress-week-${weekId}`);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function setWeekProgress(weekId: number, checked: boolean[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(`progress-week-${weekId}`, JSON.stringify(checked));
}

export function getWeekCompletionPercent(weekId: number): number {
  const progress = getWeekProgress(weekId);
  if (progress.length === 0) return 0;
  return Math.round((progress.filter(Boolean).length / progress.length) * 100);
}

export function getTotalProgress(totalWeeks: number = 11): { completed: number; total: number; percent: number } {
  let completed = 0;
  let total = 0;

  for (let i = 1; i <= totalWeeks; i++) {
    const progress = getWeekProgress(i);
    completed += progress.filter(Boolean).length;
    total += progress.length;
  }

  return {
    completed,
    total,
    percent: total > 0 ? Math.round((completed / total) * 100) : 0,
  };
}
