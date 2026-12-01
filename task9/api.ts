import { FetchOptions } from "./types"
import { ApiError } from "./err"

export async function apiFetch<T>(
    url: string,
    options: FetchOptions = {}
): Promise<T> {
    const { method = 'GET', body, headers = {} } = options

    let response: Response

    try {
        response = await fetch(url, {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...headers,
        },
        body: body !== undefined ? JSON.stringify(body) : undefined
    })
    } catch {
        throw new Error(`Нет подключения`)
    }

    if(!response.ok) {
        throw new ApiError(`Ошибка`, response.status, url)
    }

    if(response.status === 204) {
        return undefined as T
    }

    return response.json() as Promise<T>
}