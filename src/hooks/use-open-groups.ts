"use client";

import { useCallback, useSyncExternalStore } from "react";

type Store = Record<string, Record<string, boolean>>;

const KEY = "lodestar.open.v1";
const EMPTY: Store = {};
const NONE: Record<string, boolean> = {};
const listeners = new Set<() => void>();

let cachedRaw: string | null = null;
let cachedValue: Store = EMPTY;

function read(): Store {
  let raw: string | null = null;
  try {
    raw = window.sessionStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  if (raw === cachedRaw) return cachedValue;
  cachedRaw = raw;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : EMPTY;
    cachedValue =
      parsed && typeof parsed === "object" ? (parsed as Store) : EMPTY;
  } catch {
    cachedValue = EMPTY;
  }
  return cachedValue;
}

function write(next: Store) {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

export function useOpenGroups(scope: string) {
  const store = useSyncExternalStore(subscribe, read, () => EMPTY);
  const opened = store[scope] ?? NONE;

  const update = useCallback(
    (fn: (current: Record<string, boolean>) => Record<string, boolean>) => {
      const current = read();
      write({ ...current, [scope]: fn(current[scope] ?? NONE) });
    },
    [scope],
  );

  return [opened, update] as const;
}
