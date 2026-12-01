import { TodoDTO } from './types.ts'

function isTodoDTO(value: unknown): value is TodoDTO {
    return (
        typeof value === 'object' &&
        value !== null &&
        'id' in value &&
        typeof (value as Record<string, unknown>).id === 'number' &&
        'userId' in value &&
        typeof (value as Record<string, unknown>).userId === 'number' &&
        'title' in value &&
        typeof (value as Record<string, unknown>).title === 'string' &&
        'completed' in value &&
        typeof (value as Record<string, unknown>).completed === 'boolean'
    )
}

async function getVerifiedTodo(id: number): Promise<TodoDTO> {
    const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)

    if (!response.ok) {
        throw new Error(`Ошибка ${response.status}: не удалось загрузить пост`)
    }

    const data: unknown = await response.json()

    if (isTodoDTO(data)) {
        return data
    }

    throw new Error('Сервер вернул неожиданную структуру данных') 
}