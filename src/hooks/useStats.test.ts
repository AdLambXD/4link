import { describe, expect, it } from 'vitest';
import { loadStats } from './useStats';

const KEY = '4link.stats.v1';

function storageOf(raw: string | null) {
  return { getItem: (key: string) => (key === KEY ? raw : null) };
}

describe('统计读取', () => {
  it('负数归零、小数截断、字符串按 0', () => {
    expect(loadStats(storageOf('{"p1":-3,"p2":1.7,"draws":"2"}'))).toEqual({
      p1: 0,
      p2: 1,
      draws: 0,
    });
  });

  it('没有存过数据时全为零', () => {
    expect(loadStats(storageOf(null))).toEqual({ p1: 0, p2: 0, draws: 0 });
  });

  it('不是 JSON 时回退为零', () => {
    expect(loadStats(storageOf('nope'))).toEqual({ p1: 0, p2: 0, draws: 0 });
  });

  it('空对象补零', () => {
    expect(loadStats(storageOf('{}'))).toEqual({ p1: 0, p2: 0, draws: 0 });
  });

  it('JSON 不是对象时回退为零', () => {
    expect(loadStats(storageOf('"nope"'))).toEqual({ p1: 0, p2: 0, draws: 0 });
    expect(loadStats(storageOf('3'))).toEqual({ p1: 0, p2: 0, draws: 0 });
  });

  it('合法数据原样返回', () => {
    expect(loadStats(storageOf('{"p1":3,"p2":8,"draws":2}'))).toEqual({
      p1: 3,
      p2: 8,
      draws: 2,
    });
  });
});
