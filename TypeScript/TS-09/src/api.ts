import type { ApiTask } from "./types"
import { parseApiTasks } from "./validation"

const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10"
const USERS_URL = "https://jsonplaceholder.typicode.com/users?_limit=3"

export interface ApiUser {
    id: number
    name: string
}

function isApiUser(value: unknown): value is ApiUser {
    if (typeof value !== "object" || value === null) {
        return false
    }
    const v = value as Record<string, unknown>
    return typeof v.id === "number" && typeof v.name === "string"
}

export async function loadTasks(signal?: AbortSignal): Promise<ApiTask[]> {
    const response = await fetch(API_URL, { signal })

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
    }

    const raw: unknown = await response.json()
    return parseApiTasks(raw)
}

export async function loadUsers(signal?: AbortSignal): Promise<ApiUser[]> {
    const response = await fetch(USERS_URL, { signal })

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
    }

    const raw: unknown = await response.json()

    if (!Array.isArray(raw)) {
        throw new Error("Ожидался массив пользователей")
    }

    return raw.map((item) => {
        if (!isApiUser(item)) {
            throw new Error("Пользователь неверного формата")
        }
        return item
    })
}

export async function loadDashboard(
    signal?: AbortSignal
): Promise<{ tasks: ApiTask[]; users: ApiUser[] }> {
    const [tasks, users] = await Promise.all([
        loadTasks(signal),
        loadUsers(signal)
    ])
    return { tasks, users }
}