"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  emptyProgress,
  readProgress,
  subscribeProgress,
  writeProgress,
} from "@/lib/storage";

const subscribeNever = () => () => {};

export function useProgress() {
  const done = useSyncExternalStore(
    subscribeProgress,
    readProgress,
    () => emptyProgress,
  );
  const ready = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );

  const isDone = useCallback((id: string) => done[id] === true, [done]);

  const countDone = useCallback(
    (ids: string[]) => ids.reduce((n, id) => (done[id] ? n + 1 : n), 0),
    [done],
  );

  const toggle = useCallback((id: string) => {
    const current = readProgress();
    const next = { ...current };
    if (next[id]) delete next[id];
    else next[id] = true;
    writeProgress(next);
  }, []);

  const reset = useCallback(() => writeProgress({}), []);

  return { ready, isDone, countDone, toggle, reset };
}
