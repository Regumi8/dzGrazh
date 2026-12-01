import { TodoDTO, AlbumDTO } from './types.ts'
import { ApiError } from './err.ts'
import { apiFetch } from './api.ts'

async function getTodo(id:number): Promise<TodoDTO> {
    return apiFetch<TodoDTO>(`https://jsonplaceholder.typicode.com/todos/${id}`)
}

async function getAlbums(): Promise<AlbumDTO[]> {
    return apiFetch<AlbumDTO[]>(`https://jsonplaceholder.typicode.com/albums`)
}

async function createTodo(data: Omit<TodoDTO, 'id'>): Promise<TodoDTO> {
    return apiFetch<TodoDTO>(`https://jsonplaceholder.typicode.com/todos`,
        { method: 'POST', body: data })
}

async function loadTodoSafely(id: number): Promise<TodoDTO | null> {
    try {
        const post = await apiFetch<TodoDTO>(`https://jsonplaceholder.typicode.com/todos/${id}`)
        console.log(post.title)
        return post
    } catch (error) {
        if (error instanceof ApiError) {
            if (error.statusCode === 404) {
                console.log('Пост не найден')
                return null
            } else {
                console.log('Проверьте подключение к интернету')
                return null
            }
        }
        console.log('Неизвестная ошибка', error)
        return null
    }
}