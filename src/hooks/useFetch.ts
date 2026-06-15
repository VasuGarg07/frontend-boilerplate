import { useState, useEffect } from 'react'

export function useFetch<T>(url: string) {
    const [data, setData] = useState<T | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let active = true; // api call cancellation flag;
        setLoading(true);
        setError(null);

        fetch(url)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`)
                return res.json();
            })
            .then((json) => {
                if (!active) return;
                setData(json as T);
                setError(null);
            })
            .catch((e) => {
                if (!active) return;
                setData(null);
                setError(e.message);
            })
            .finally(() => {
                if (!active) return;
                setLoading(false);
            })

        return () => { active = false }
    }, [url])

    return { data, loading, error }
}