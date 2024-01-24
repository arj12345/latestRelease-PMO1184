export interface SimpleResponse<T> {
    success: boolean,
    message: string,
    data: T
}