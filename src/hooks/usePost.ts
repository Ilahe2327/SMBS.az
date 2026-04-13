import type { ProgramDownloading } from "@/types";
import { useState } from "react";

export function usePost<T, B = unknown>(postFn: (body: B) => Promise<T>) {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState(false)


    const submit = async (body: B) => {
        setLoading(true)
        try {
            await postFn(body)
            console.log('uğurlu')
            setSuccess(true)
        } catch (err: any) {
            console.log('ugursuz xeta' + err)
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return { submit, error, loading, success }
}