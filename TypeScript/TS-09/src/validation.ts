import type { ApiTask } from "./types"

export function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object"
        && value !== null
        && !Array.isArray(value)
}

export function isApiTask(value: unknown): value is ApiTask {
    if (!isRecord(value)) {
        return false
    }

    return Number.isInteger(value.userId)
        && Number.isInteger(value.id)
        && typeof value.title === "string"
        && typeof value.completed === "boolean"
}

export function parseApiTasks(value: unknown): ApiTask[] {
    if (!Array.isArray(value)) {
        throw new Error("Ожидался массив задач")
    }

    const items: unknown[] = value
    const result: ApiTask[] = []

    for (const item of items) {
        if (!isApiTask(item)) {
            throw new Error("Получена задача неверного формата")
        }
        result.push(item)
    }

    return result
}

export function getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
        return error.message
    }
    return "Произошла неизвестная ошибка"
}