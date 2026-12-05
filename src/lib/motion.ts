/**
 * 下落动画的时间参数：JS 排期与 CSS 动画共用同一套数字，
 * 避免「棋子还没落到底，棋盘就开始旋转」这类对不上的问题。
 */

/** 下落的基本时长，保证一格的短距离也看得清。 */
export const DROP_BASE_MS = 90;
/** 每多下落一格增加的时长。 */
export const DROP_PER_CELL_MS = 52;
/** 下落时长上限：大棋盘超过后整体提速，避免一步等一秒。 */
export const DROP_MAX_MS = 640;

/** 塌落（旋转后重新落底）的基本时长。 */
export const SETTLE_BASE_MS = 60;
/** 塌落每多一格增加的时长。 */
export const SETTLE_PER_CELL_MS = 45;
/** 塌落时长上限。 */
export const SETTLE_MAX_MS = 640;
/** 塌落时相邻两列的开始间隔，从左到右依次砸下去。 */
export const SETTLE_STAGGER_MS = 28;

/** 旋转阶段整块棋盘转 90° 的时长，和 CSS 的 board-spin 保持一致。 */
export const ROTATE_MS = 470;

/** 旋转模式里落子后至少要等这么久再开始旋转。 */
export const MIN_DROP_PHASE_MS = 320;

/** 落地压扁与轻微震屏的时长。 */
export const IMPACT_MS = 170;

function clampCells(cells: number): number {
  if (!Number.isFinite(cells)) return 1;
  return Math.max(1, Math.round(cells));
}

/** 单颗棋子从顶部落到目标格需要的时间。 */
export function dropDurationMs(cells: number): number {
  return Math.min(DROP_BASE_MS + clampCells(cells) * DROP_PER_CELL_MS, DROP_MAX_MS);
}

/** 旋转后棋子塌落到新底部的时间。 */
export function settleDurationMs(cells: number): number {
  return Math.min(
    SETTLE_BASE_MS + clampCells(cells) * SETTLE_PER_CELL_MS,
    SETTLE_MAX_MS,
  );
}

/** 塌落阶段某一列的开始延迟。 */
export function settleDelayMs(col: number): number {
  return Math.max(0, Math.round(col)) * SETTLE_STAGGER_MS;
}

/**
 * 塌落阶段的总时长：取最晚落地的那颗棋子（列延迟 + 该列的下落时间）。
 * `falls` 的键是棋盘索引，值是该棋子要下落的格数。
 */
export function settleTotalMs(
  falls: Readonly<Record<number, number>> | null | undefined,
  cols: number,
): number {
  if (!falls || cols <= 0) return 0;
  let total = 0;
  for (const [key, cells] of Object.entries(falls)) {
    if (!cells || cells <= 0) continue;
    const col = Number(key) % cols;
    const landed = settleDelayMs(col) + settleDurationMs(cells);
    if (landed > total) total = landed;
  }
  return total;
}
