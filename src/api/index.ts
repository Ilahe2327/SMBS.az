
const BASE_URL = 'https://localhost:7163/api'
export async function apiFetch<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${BASE_URL}${endpoint}`)

    if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`)
    }
    const data: ApiResponse<T> = await response.json()
    return data.success.responseValue
}

// export function apiFetch<T>(endpoint:string):Promise<T>{
//     return fetch(`${BASE_URL}${endpoint}`)
//     .then(res=>{
//         if(!res.ok){
//             throw new Error(`${res.status} ${res.statusText}`)
//         }
//         return res.json()
//     })
//     .then((data : ApiResponse<T>)=>data.success.responseValue)
// }

export type ApiResponse<T> = {
    isSuccess: boolean
    success: {
        responseValue: T
        statusCode: number
        message: string
    }
    error: null | string
}