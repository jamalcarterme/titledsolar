/** Public, non-secret configuration only. Anything here ships to the browser. */
export const env = {
  apiUrl: (process.env.NEXT_PUBLIC_API_URL ?? '').replace(/\/$/, ''),
  get useMocks() { return !this.apiUrl; },
};
