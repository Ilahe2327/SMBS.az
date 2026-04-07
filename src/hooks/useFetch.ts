import { useEffect, useState } from "react";

export function useFetch<T>(fetchFn: () => Promise<T>) {
    const [data, setData] = useState<T | null>(null)
    const [loading, setLoading] = useState<boolean | null>(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        fetchFn()
            .then(res => setData(res ?? null))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false))
    }, [])
    return { data, error, loading }

}