/** localStorage-backed stand-in for the backend. Data is per-browser only. */
const PREFIX = 'titled:v1:';
const memory = new Map<string, unknown>();

export const delay = (ms = 200) => new Promise((r) => setTimeout(r, ms));

export function read<T>(key: string, seed: T): T {
  if (memory.has(key)) return memory.get(key) as T;
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw) return JSON.parse(raw) as T;
  } catch { /* storage unavailable */ }
  return seed;
}

export function write<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    memory.delete(key);
  } catch {
    throw new Error('Browser storage is full. Use smaller files while in demo mode.');
  }
}
