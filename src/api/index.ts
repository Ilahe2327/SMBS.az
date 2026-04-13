const BASE_URL = 'https://localhost:7163/api'
const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjEiLCJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoic3RyaW5nIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoic3RyaW5nIiwiaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlIjoiQWRtaW4iLCJleHAiOjE3NzU5ODQyNTQsImlzcyI6Imh0dHA6Ly9sb2NhbGhvc3Q6NTA1MiIsImF1ZCI6Imh0dHA6Ly9sb2NhbGhvc3Q6NTA1MiJ9.WsyHEAedtCgELcEcyNKjUk4RpIn_SNjkf26NtLwzD2Q'
export async function apiFetch<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${BASE_URL}${endpoint}`)

    if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`)
    }
    const data: ApiResponse<T> = await response.json()
    return data.success.responseValue
}
export async function apiPost<T>(endpoint: string, body: unknown): Promise<T> {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(body)
    })
    const data: ApiResponse<T> = await response.json()
    return data.success.responseValue
}


export type ApiResponse<T> = {
    isSuccess: boolean
    success: {
        responseValue: T
        statusCode: number
        message: string
    }
    error: null | string
}