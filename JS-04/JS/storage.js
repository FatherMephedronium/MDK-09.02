import { isValidTask } from "./data.js";
export function loadTasks() {
    let savedText;
    try {
        savedText = localStorage.getItem("savedTasks");
    } catch (error) {
        console.warn("localStorage недоступен:", error);
        return [];
    }
    if (savedText === null) {
        return [];
    }
    let parsed;
    try {
        parsed = JSON.parse(savedText);
    } catch (error) {
        console.error("Сохранённые данные повреждены", error);
        return [];
    }
    if (!Array.isArray(parsed)) {
        console.warn("Сохранённое значение — не массив");
        return [];
    }
    return parsed.filter(isValidTask);
}
export function saveTasks(tasks) {
    try {
        localStorage.setItem("savedTasks", JSON.stringify(tasks));
    } catch (error) {
        console.error("Не удалось сохранить данные", error);
    }
}