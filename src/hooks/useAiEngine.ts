import { useCallback, useEffect, useRef } from 'react';
import type { Difficulty, MoveOptions, MoveResult } from '../ai/engine';
import type { DuoPlayer, GameConfig } from '../game/rules';

interface Pending {
  resolve: (result: MoveResult) => void;
  reject: (error: Error) => void;
}

interface WorkerResponse {
  id: number;
  result: MoveResult;
}

/**
 * 把 AI 搜索放进 Web Worker，避免困难档思考时卡住界面。
 */
export function useAiEngine() {
  const workerRef = useRef<Worker | null>(null);
  const pendingRef = useRef(new Map<number, Pending>());
  const nextIdRef = useRef(1);

  useEffect(() => {
    const worker = new Worker(new URL('../ai/worker.ts', import.meta.url), {
      type: 'module',
    });
    // pendingRef.current 从不重新赋值，先取出 Map，cleanup 里不再读 ref.current
    const pending = pendingRef.current;

    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      const item = pending.get(event.data.id);
      if (!item) return;
      pending.delete(event.data.id);
      item.resolve(event.data.result);
    };

    worker.onerror = (event) => {
      const error = new Error(event.message || 'AI worker error');
      for (const item of pending.values()) item.reject(error);
      pending.clear();
    };

    workerRef.current = worker;

    return () => {
      worker.terminate();
      workerRef.current = null;
      for (const item of pending.values()) item.reject(new Error('AI worker terminated'));
      pending.clear();
    };
  }, []);

  return useCallback(
    (
      board: readonly number[],
      heights: readonly number[],
      player: DuoPlayer,
      difficulty: Difficulty,
      config: GameConfig,
      options?: MoveOptions,
    ) => {
      return new Promise<MoveResult>((resolve, reject) => {
        const worker = workerRef.current;
        if (!worker) {
          reject(new Error('AI 引擎尚未就绪'));
          return;
        }
        const id = nextIdRef.current++;
        pendingRef.current.set(id, { resolve, reject });
        worker.postMessage({
          id,
          board: Array.from(board),
          heights: Array.from(heights),
          player,
          difficulty,
          config,
          options,
        });
      });
    },
    [],
  );
}
