// async function getTodo(id: number): Promise<TodoDTO> {
//     const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)

//     if (!response.ok) {
//      throw new Error(`Ошибка ${response.status}: не удалось загрузить пост`)
//     }

//     const data: TodoDTO = await response.json()
//     return data
// }

// async function getAlbums(): Promise<AlbumDTO[]> {
//     const response = await fetch(`https://jsonplaceholder.typicode.com/albums`)

//     if (!response.ok) {
//         throw new Error(`Ошибка ${response.status}`)
//     }

//     const data: AlbumDTO[] = await response.json()
//     return data
// }