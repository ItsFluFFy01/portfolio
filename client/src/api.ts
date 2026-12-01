import { useEffect, useState } from "react";

export const API = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

export function useFetch<T>(path: string) {
  const [data, setData] = useState<T[]>([]);
  const [error, setError] = useState(false);
  useEffect(() => {
    fetch(`${API}${path}`).then((r) => r.json()).then(setData).catch(() => setError(true));
  }, [path]);
  return { data, error };
}