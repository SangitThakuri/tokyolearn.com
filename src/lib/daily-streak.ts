/** Browser-only study-day tracking, shared by the daily challenge and streak tool. */

const STORAGE_KEY = "tokyolearn:daily:v1";
const listeners = new Set<() => void>();
let cached: readonly string[] | null = null;

function read(): readonly string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value)
      ? value.filter((item): item is string => typeof item === "string").sort()
      : [];
  } catch {
    return [];
  }
}

export function todayString(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function getStreakSnapshot(): readonly string[] {
  if (typeof window === "undefined") return [];
  if (!cached) cached = read();
  return cached;
}

export function getServerStreakSnapshot(): readonly string[] {
  return [];
}

export function getTodaySnapshot(): string {
  return typeof window === "undefined" ? "" : todayString();
}

export function getServerTodaySnapshot(): string {
  return "";
}

export function getNowSnapshot(): number {
  return typeof window === "undefined" ? 0 : Date.now();
}

export function getServerNowSnapshot(): number {
  return 0;
}

export function subscribeNoop(): () => void {
  return () => {};
}

export function subscribeStreak(onChange: () => void): () => void {
  listeners.add(onChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cached = null;
      onChange();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(onChange);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function persist(days: readonly string[]): void {
  cached = [...days].sort();
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cached));
  } catch {
    // In-memory state still works when storage is blocked.
  }
  for (const listener of listeners) listener();
}

export function recordStudyDay(date: string): void {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
  const days = getStreakSnapshot();
  if (days.includes(date)) return;
  persist([...days, date]);
}

export function toggleStudyDay(date: string): void {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
  const days = getStreakSnapshot();
  persist(days.includes(date) ? days.filter((day) => day !== date) : [...days, date]);
}

function shiftDay(date: string, offset: number): string {
  const [year, month, day] = date.split("-").map(Number);
  const value = new Date(year, month - 1, day);
  value.setDate(value.getDate() + offset);
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}-${String(value.getDate()).padStart(2, "0")}`;
}

/** Consecutive days ending today, or ending yesterday if today is not done yet. */
export function currentStreak(days: readonly string[], today: string): number {
  if (!today) return 0;
  const done = new Set(days);
  let cursor = done.has(today) ? today : shiftDay(today, -1);
  if (!done.has(cursor)) return 0;
  let streak = 0;
  while (done.has(cursor)) {
    streak += 1;
    cursor = shiftDay(cursor, -1);
  }
  return streak;
}

export function longestStreak(days: readonly string[]): number {
  let best = 0;
  let running = 0;
  let previous = "";
  for (const day of [...days].sort()) {
    running = previous && shiftDay(previous, 1) === day ? running + 1 : 1;
    best = Math.max(best, running);
    previous = day;
  }
  return best;
}
