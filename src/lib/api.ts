const BASE = process.env.API_URL || 'http://localhost:5000/api/v1';

export async function apiGet<T = any>(path: string, revalidate = 60): Promise<T | null> {
  try {
    const res = await fetch(`${BASE}${path}`, { next: { revalidate } });
    if (!res.ok) return null;
    const json = await res.json();
    return (json.data ?? null) as T;
  } catch {
    return null;
  }
}

export async function apiGetNoStore<T = any>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${BASE}${path}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const json = await res.json();
    return (json.data ?? null) as T;
  } catch {
    return null;
  }
}

export { BASE as API_BASE };
