export interface ApiTask {
    userId: number
    id: number
    title: string
    completed: boolean
}

export type LoadState<T> =
    | { status: "idle" }
    | { status: "loading" }
    | { status: "success"; data: T }
    | { status: "error"; message: string }