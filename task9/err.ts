export class ApiError extends Error {
    constructor(message: string, public readonly statusCode: number, public readonly url: string) {
        super(message)
        this.name = 'ApiError'
    }
}