export function validateTitle(value) {
    if (typeof value !== "string") {
        return { ok: false, message: "Введите текст задачи." };
    }
    const trimmed = value.trim();
    if (trimmed.length === 0) {
        return { ok: false, message: "Введите текст задачи." };
    }
    if (trimmed.length > 120) {
        return { ok: false, message: "Слишком длинная задача (максимум 120 символов)." };
    }
    return { ok: true, text: trimmed };
}
export function isValidTask(item) {
    return (
        item !== null &&
        typeof item === "object" &&
        typeof item.id === "string" &&
        typeof item.text === "string" &&
        item.text.trim().length > 0 &&
        typeof item.done === "boolean"
    );
}
function createId() {
    const time = Date.now();
    const random = Math.floor(Math.random() * 1e6);
    return `${time}-${random}`;
}
export function createTask(text) {
    return {
        id: createId(),
        text: text,
        done: false,
    };
}
export function filterTasks(tasks, filter) {
    if (filter === "active") return tasks.filter((t) => !t.done);
    if (filter === "done") return tasks.filter((t) => t.done);
    return tasks;
}
export function countStats(tasks) {
    const done = tasks.filter((t) => t.done).length;
    return {
        total: tasks.length,
        active: tasks.length - done,
        done: done,
    };
}