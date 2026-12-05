import { describe, expect, it } from 'vitest';
import { isEditableTarget, resolveShortcut } from './shortcuts';

const base = {
  key: 'r',
  cols: 6,
  mode: 'pve' as const,
  status: 'playing' as const,
  resultVisible: false,
};

describe('快捷键', () => {
  it('在线对局进行中按 r 不发重赛请求', () => {
    expect(resolveShortcut({ ...base, mode: 'online' })).toBeNull();
  });

  it('在线结算面板按 r 仍然不做任何事', () => {
    expect(resolveShortcut({ ...base, mode: 'online', resultVisible: true })).toBeNull();
  });

  it('本地对局按 r 重开', () => {
    expect(resolveShortcut({ ...base, mode: 'pve' })).toEqual({ type: 'restart' });
    expect(resolveShortcut({ ...base, key: 'R' })).toEqual({ type: 'restart' });
  });

  it('结算面板打开时 Escape 不悔棋', () => {
    expect(resolveShortcut({ ...base, key: 'Escape', resultVisible: true })).toBeNull();
  });

  it('对局进行中 Escape 悔棋', () => {
    expect(resolveShortcut({ ...base, key: 'Escape' })).toEqual({ type: 'undo' });
  });

  it('对局已结束时 Escape 不悔棋', () => {
    expect(resolveShortcut({ ...base, key: 'Escape', status: 'won' })).toBeNull();
  });

  it('数字键落在列范围内', () => {
    expect(resolveShortcut({ ...base, key: '6' })).toEqual({ type: 'play', col: 5 });
    expect(resolveShortcut({ ...base, key: '1' })).toEqual({ type: 'play', col: 0 });
  });

  it('数字键越界时不落子', () => {
    expect(resolveShortcut({ ...base, key: '0' })).toBeNull();
    expect(resolveShortcut({ ...base, key: '7' })).toBeNull();
  });

  it('0 键在 10 列棋盘上代表第 10 列', () => {
    expect(resolveShortcut({ ...base, key: '0', cols: 10 })).toEqual({
      type: 'play',
      col: 9,
    });
  });

  it('结算面板打开时数字键不落子', () => {
    expect(resolveShortcut({ ...base, key: '3', resultVisible: true })).toBeNull();
  });

  it('其它按键忽略', () => {
    expect(resolveShortcut({ ...base, key: 'a' })).toBeNull();
    expect(resolveShortcut({ ...base, key: 'ArrowUp' })).toBeNull();
    expect(resolveShortcut({ ...base, key: 'Enter' })).toBeNull();
  });
});

describe('可编辑目标', () => {
  it('输入类元素返回 true', () => {
    expect(isEditableTarget({ tagName: 'INPUT' })).toBe(true);
    expect(isEditableTarget({ tagName: 'input' })).toBe(true);
    expect(isEditableTarget({ tagName: 'TEXTAREA' })).toBe(true);
    expect(isEditableTarget({ tagName: 'SELECT' })).toBe(true);
    expect(isEditableTarget({ tagName: 'DIV', isContentEditable: true })).toBe(true);
  });

  it('普通元素与 null 返回 false', () => {
    expect(isEditableTarget({ tagName: 'DIV' })).toBe(false);
    expect(isEditableTarget({ tagName: 'BUTTON' })).toBe(false);
    expect(isEditableTarget(null)).toBe(false);
    expect(isEditableTarget({})).toBe(false);
  });
});
