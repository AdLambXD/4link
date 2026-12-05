import type { MatchConfig } from '../components/Menu';
import type { GameState } from '../game/rules';

export type ShortcutAction =
  { type: 'play'; col: number } | { type: 'undo' } | { type: 'restart' };

export interface ShortcutInput {
  key: string;
  cols: number;
  mode: MatchConfig['mode'];
  status: GameState['status'];
  resultVisible: boolean;
}

/**
 * 把按键翻译成动作。纯函数，便于测试：
 * - 数字键 1–9 落子，0 代表第 10 列；越界或结算面板打开时不做任何事。
 * - Escape 悔棋，只在对局进行中且结算面板未打开时生效。
 * - r/R 重开；在线模式一律禁用，重赛只能点结算面板的按钮，避免误发网络请求。
 */
export function resolveShortcut(input: ShortcutInput): ShortcutAction | null {
  const { key, cols, mode, status, resultVisible } = input;
  const lower = key.toLowerCase();

  if (key.length === 1 && key >= '0' && key <= '9') {
    if (resultVisible) return null;
    const col = key === '0' ? 9 : Number(key) - 1;
    return col < cols ? { type: 'play', col } : null;
  }

  if (key === 'Escape') {
    if (resultVisible || status !== 'playing') return null;
    return { type: 'undo' };
  }

  if (lower === 'r') {
    return mode === 'online' ? null : { type: 'restart' };
  }

  return null;
}

/** 焦点在输入框里时不响应游戏快捷键。 */
export function isEditableTarget(
  target: { tagName?: string; isContentEditable?: boolean } | null,
): boolean {
  if (!target) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName?.toUpperCase();
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
}
