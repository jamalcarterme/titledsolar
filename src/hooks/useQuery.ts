'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

export function useQuery<T>(fetcher: () => Promise<T>) {
  const ref = useRef(fetcher);
  ref.current = fetcher;
  const [data, setData] = useState<T>();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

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
