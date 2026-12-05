import { useCallback, useEffect, useState } from 'react';
import type { DuoPlayer } from '../game/rules';

export interface Stats {
  p1: number;
  p2: number;
  draws: number;
}

const STORAGE_KEY = '4link.stats.v1';
const EMPTY: Stats = { p1: 0, p2: 0, draws: 0 };

/** 统计读数只接受 JSON 数字：字符串/布尔/缺失一律按 0，负数归零，小数截断。 */
function toCount(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.max(0, Math.trunc(value))
    : 0;
}

/**
 * 读取统计。storage 可注入，默认用 localStorage（不可用时返回全零）。
 */
export function loadStats(
  storage: { getItem(key: string): string | null } | undefined = typeof localStorage ===
  'undefined'
    ? undefined
    : localStorage,
): Stats {
  if (!storage) return EMPTY;
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return EMPTY;
    const record = parsed as Record<string, unknown>;
    return {
      p1: toCount(record.p1),
      p2: toCount(record.p2),
      draws: toCount(record.draws),
    };
  } catch {
    return EMPTY;
  }
}

export function useStats() {
  const [stats, setStats] = useState<Stats>(() => loadStats());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // 隐私模式下写不进去就算了
    }
  }, [stats]);

  const record = useCallback((winner: DuoPlayer | null) => {
    setStats((prev) => {
      if (winner === null) return { ...prev, draws: prev.draws + 1 };
      if (winner === 1) return { ...prev, p1: prev.p1 + 1 };
      return { ...prev, p2: prev.p2 + 1 };
    });
  }, []);

  const reset = useCallback(() => setStats(EMPTY), []);

  return { stats, record, reset };
}
