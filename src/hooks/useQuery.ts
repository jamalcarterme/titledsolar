'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

/** `initial` is server-rendered data, so the content is in the page HTML; it is then refreshed. */
export function useQuery<T>(fetcher: () => Promise<T>, initial?: T) {
  const ref = useRef(fetcher);
  ref.current = fetcher;
  const [data, setData] = useState<T | undefined>(initial);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(initial === undefined);

  const refetch = useCallback(async () => {
    try {
      setData(await ref.current());
      setError('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void refetch(); }, [refetch]);
  return { data, error, loading, refetch };
}
