import {
  PEOPLE, INITIAL_CHATS, INITIAL_THREADS,
  type Person, type Chat, type Msg, grad,
} from "./data";

/* ---- scheduled messages ---- */
export type Scheduled = {
  id: string;
  contactId: string;
  text: string;
  at: number;        // delivery time (ms epoch)
  delivered: boolean;
};

/* ---- the whole persisted app state ---- */
export type AppState = {
  people: Record<string, Person>;
  chats: Chat[];
  threads: Record<string, Msg[]>;
  scheduled: Scheduled[];
};

const KEY = "oneonone.state.v1";

export function defaultState(): AppState {
  return {
    people: structuredClone(PEOPLE),
    chats: structuredClone(INITIAL_CHATS),
    threads: structuredClone(INITIAL_THREADS),
    scheduled: [],
  };
}

export function loadState(): AppState {
  if (typeof window === "undefined") return defaultState();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const d = defaultState();
    return {
      people: parsed.people ?? d.people,
      chats: parsed.chats ?? d.chats,
      threads: parsed.threads ?? d.threads,
      scheduled: parsed.scheduled ?? d.scheduled,
    };
  } catch {
    return defaultState();
  }
}

export function saveState(s: AppState) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* ignore quota / private-mode errors */
  }
}

export function resetState() {
  if (typeof window !== "undefined") localStorage.removeItem(KEY);
}

/* ---- helpers ---- */
export function genId(prefix = "c") {
  return prefix + "_" + Math.random().toString(36).slice(2, 9);
}

export function initialsFrom(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const PALETTE: [string, string][] = [
  ["#34d399", "#0f766e"], ["#f472b6", "#9d2c7a"], ["#fb923c", "#b45309"],
  ["#60a5fa", "#1e40af"], ["#a78bfa", "#6d28d9"], ["#f87171", "#991b1b"],
  ["#2dd4bf", "#115e59"], ["#facc15", "#a16207"], ["#38bdf8", "#075985"],
];
export function pickAvatar(seed: number) {
  const [a, b] = PALETTE[seed % PALETTE.length];
  return grad(a, b);
}

/* HH:MM (+ optional day offset) -> next matching timestamp */
export function timeToTimestamp(hhmm: string, dayOffset = 0): number {
  const [h, m] = hhmm.split(":").map(Number);
  const d = new Date();
  d.setSeconds(0, 0);
  d.setHours(h, m);
  if (dayOffset) d.setDate(d.getDate() + dayOffset);
  else if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1); // next occurrence
  return d.getTime();
}

export function fmtClock(ms: number) {
  const d = new Date(ms);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
