import { beforeEach, describe, expect, it, vi } from 'vitest';
import { playDrop, playWin } from './sound';

/** 记录构造次数，其余方法只求不报错。 */
const created = { count: 0 };

class FakeNode {
  type = 'sine';
  frequency = { setValueAtTime() {}, exponentialRampToValueAtTime() {}, value: 0 };
  gain = { setValueAtTime() {}, exponentialRampToValueAtTime() {} };
  connect() {
    return this;
  }
  start() {}
  stop() {}
}

/** 自动播放策略拒绝恢复：resume() 返回 rejected Promise。 */
class FakeAudioContext {
  state: AudioContextState = 'suspended';
  currentTime = 0;
  destination = {};
  constructor() {
    created.count += 1;
  }
  resume(): Promise<void> {
    return Promise.reject(new Error('blocked by autoplay policy'));
  }
  createOscillator() {
    return new FakeNode();
  }
  createGain() {
    return new FakeNode();
  }
}

describe('音效', () => {
  beforeEach(() => {
    created.count = 0;
    vi.stubGlobal('AudioContext', FakeAudioContext);
  });

  it('resume() 被拒绝时 playDrop 不抛异常，也不留下未处理拒绝', async () => {
    expect(() => playDrop(1, true)).not.toThrow();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });

  it('resume() 被拒绝时 playWin 不抛异常，也不留下未处理拒绝', async () => {
    expect(() => playWin(true)).not.toThrow();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });

  it('音效关闭时直接返回', () => {
    playDrop(1, false);
    expect(created.count).toBe(0);
  });
});
