import { describe, expect, it } from 'vitest';
import {
  DROP_BASE_MS,
  DROP_MAX_MS,
  DROP_PER_CELL_MS,
  MIN_DROP_PHASE_MS,
  SETTLE_STAGGER_MS,
  dropDurationMs,
  settleDelayMs,
  settleDurationMs,
  settleTotalMs,
} from './motion';

describe('下落时长', () => {
  it('按格数线性增长', () => {
    expect(dropDurationMs(1)).toBe(DROP_BASE_MS + DROP_PER_CELL_MS);
    expect(dropDurationMs(4)).toBe(DROP_BASE_MS + 4 * DROP_PER_CELL_MS);
  });

  it('超过上限后不再变长', () => {
    expect(dropDurationMs(16)).toBe(DROP_MAX_MS);
    expect(dropDurationMs(40)).toBe(DROP_MAX_MS);
  });

  it('把非法格数兜底成一格', () => {
    expect(dropDurationMs(0)).toBe(DROP_BASE_MS + DROP_PER_CELL_MS);
    expect(dropDurationMs(-3)).toBe(DROP_BASE_MS + DROP_PER_CELL_MS);
    expect(dropDurationMs(Number.NaN)).toBe(DROP_BASE_MS + DROP_PER_CELL_MS);
  });

  it('随格数单调不减，且不超过旋转等待的下限', () => {
    for (let cells = 2; cells <= 16; cells += 1) {
      expect(dropDurationMs(cells)).toBeGreaterThanOrEqual(dropDurationMs(cells - 1));
    }
    expect(Math.max(MIN_DROP_PHASE_MS, dropDurationMs(1))).toBe(MIN_DROP_PHASE_MS);
  });
});

describe('塌落时长', () => {
  it('按格数增长并封顶', () => {
    expect(settleDurationMs(1)).toBeLessThan(settleDurationMs(6));
    expect(settleDurationMs(16)).toBe(settleDurationMs(40));
  });

  it('列延迟从左到右递增', () => {
    expect(settleDelayMs(0)).toBe(0);
    expect(settleDelayMs(3)).toBe(3 * SETTLE_STAGGER_MS);
  });
});

describe('塌落总时长', () => {
  it('没有棋子下落时为零', () => {
    expect(settleTotalMs({}, 6)).toBe(0);
    expect(settleTotalMs(null, 6)).toBe(0);
  });

  it('取最晚落地的那颗棋子', () => {
    // 6 列 6 行：索引 0 是第 0 列，索引 5 是第 5 列。
    const falls = { 0: 1, 5: 6 };
    const last = settleDelayMs(5) + settleDurationMs(6);
    expect(settleTotalMs(falls, 6)).toBe(last);
  });

  it('忽略零格下落', () => {
    expect(settleTotalMs({ 0: 0, 1: 2 }, 6)).toBe(settleDelayMs(1) + settleDurationMs(2));
  });
});
