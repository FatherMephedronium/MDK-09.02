const STORAGE_KEY = "tasks_v1";
const ALLOWED_PRIORITIES = ["low", "normal", "high"];
const ALLOWED_HOSTS = ["example.com", "docs.example.org"];

const taskListElement = document.getElementById("task-list");
const statusElement = document.getElementById("status");
const form = document.getElementById("task-form");
const titleInput = document.getElementById("task-title");
const prioritySelect = document.getElementById("task-priority");
const linkInput = document.getElementById("task-link");
const clearButton = document.getElementById("clear-btn");

let tasks = [];

function setStatus(message, kind = "info") {
    statusElement.textContent = message;
    statusElement.dataset.kind = kind;
}

function validateTitle(raw) {
    if (typeof raw !== "string") {
        return { ok: false, error: "Некорректное значение названия." };
    }
    const value = raw.trim();
    if (value.length === 0) {
        return { ok: false, error: "Введите название задачи." };
    }
    if (value.length > 80) {
        return { ok: false, error: "Название должно быть не длиннее 80 символов." };
    }
    return { ok: true, value };
}

function validatePriority(raw) {
    if (!ALLOWED_PRIORITIES.includes(raw)) {
        return { ok: false, error: "Недопустимый приоритет." };
    }
    return { ok: true, value: raw };
}

function validateLink(raw) {
    if (typeof raw !== "string") {
        return { ok: false, error: "Некорректное значение ссылки." };
    }
    const trimmed = raw.trim();
    if (trimmed === "") {
        return { ok: true, value: null };
    }

    let url;
    try {
        url = new URL(trimmed);
    } catch {
        return { ok: false, error: "Ссылка должна быть полным URL." };
    }

    if (url.protocol !== "https:") {
        return { ok: false, error: "Разрешены только HTTPS-ссылки." };
    }

    if (!ALLOWED_HOSTS.includes(url.hostname)) {
        return { ok: false, error: "Домен ссылки не разрешён." };
    }

    return { ok: true, value: url.href };
}

function renderTask(task) {
    const li = document.createElement("li");
    li.dataset.taskId = task.id;

    const titleSpan = document.createElement("span");
    titleSpan.textContent = task.title;
    li.append(titleSpan);

    const prioritySpan = document.createElement("span");
    prioritySpan.textContent = ` [приоритет: ${task.priority}]`;
    li.append(prioritySpan);

    if (task.link) {
        const link = document.createElement("a");
        link.href = task.link;
        link.textContent = " Открыть ссылку";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        li.append(link);
    }

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = " Удалить";
    removeButton.addEventListener("click", () => {
        removeTask(task.id);
    });
    li.append(removeButton);

    return li;
}

function renderAll() {
    taskListElement.textContent = "";
    for (const task of tasks) {
        taskListElement.append(renderTask(task));
    }
}

function loadTasks() {
    let raw;
    try {
        raw = localStorage.getItem(STORAGE_KEY);
    } catch {
        setStatus("Хранилище недоступно. Данные не сохранятся.", "error");
        return [];
    }

    if (raw === null) return [];

    let parsed;
    try {
        parsed = JSON.parse(raw);
    } catch {
        setStatus("Сохранённые данные повреждены, список пуст.", "error");
        return [];
    }

    if (!Array.isArray(parsed)) {
        setStatus("Сохранённые данные имеют неверный формат, список пуст.", "error");
        return [];
    }

    const result = [];
    for (const item of parsed) {
        if (!item || typeof item !== "object") continue;

        const titleCheck = validateTitle(item.title);
        if (!titleCheck.ok) continue;

        const priorityCheck = validatePriority(item.priority);
        if (!priorityCheck.ok) continue;

        const linkCheck = validateLink(item.link ?? "");
        if (!linkCheck.ok) continue;

        const id = typeof item.id === "string" && item.id.length > 0
            ? item.id
            : generateId();

        result.push({
            id,
            title: titleCheck.value,
            priority: priorityCheck.value,
            link: linkCheck.value
        });
    }

    return result;
}

function saveTasks() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
        setStatus("Не удалось сохранить данные в браузере.", "error");
    }
}

function generateId() {
    return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
}

function handleSubmit(event) {
    event.preventDefault();

    const titleCheck = validateTitle(titleInput.value);
    if (!titleCheck.ok) {
        setStatus(titleCheck.error, "error");
        return;
    }

    const priorityCheck = validatePriority(prioritySelect.value);
    if (!priorityCheck.ok) {
        setStatus(priorityCheck.error, "error");
        return;
    }

    const linkCheck = validateLink(linkInput.value);
    if (!linkCheck.ok) {
        setStatus(linkCheck.error, "error");
        return;
    }

    const task = {
        id: generateId(),
        title: titleCheck.value,
        priority: priorityCheck.value,
        link: linkCheck.value
    };

    tasks.push(task);
    saveTasks();
    renderAll();

    form.reset();
    titleInput.focus();
    setStatus("Задача добавлена.", "success");
}

function removeTask(id) {
    const before = tasks.length;
    tasks = tasks.filter(t => t.id !== id);
    if (tasks.length === before) {
        setStatus("Задача не найдена.", "error");
        return;
    }
    saveTasks();
    renderAll();
    setStatus("Задача удалена.", "success");
}

function clearAll() {
    if (tasks.length === 0) {
        setStatus("Список уже пуст.", "info");
        return;
    }
    tasks = [];
    saveTasks();
    renderAll();
    setStatus("Все задачи удалены.", "success");
}

function init() {
    tasks = loadTasks();
    renderAll();

    form.addEventListener("submit", handleSubmit);
    clearButton.addEventListener("click", clearAll);

    setStatus("Готово. Данные загружены.", "info");
}

init();