import { filterTasks, countStats } from "./data.js";

export function render(tasks, filter, handlers) {
    const listEl = document.getElementById("task-list");
    const emptyEl = document.getElementById("empty-message");
    const filterButtons = document.querySelectorAll(".filter");

    const visible = filterTasks(tasks, filter);

    listEl.replaceChildren();

    visible.forEach((task) => {
        listEl.appendChild(createTaskItem(task, handlers));
    });

    if (visible.length === 0) {
        emptyEl.classList.remove("hidden");
        emptyEl.textContent = tasks.length === 0
            ? "Задач пока нет"
            : "Нет задач в этой категории";
    } else {
        emptyEl.classList.add("hidden");
    }

    const stats = countStats(tasks);
    document.getElementById("stat-total").textContent = String(stats.total);
    document.getElementById("stat-active").textContent = String(stats.active);
    document.getElementById("stat-done").textContent = String(stats.done);

    filterButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.filter === filter);
    });
}
function createTaskItem(task, handlers) {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => handlers.onToggle(task.id));

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-btn";
    delBtn.textContent = "✕";
    delBtn.title = "Удалить задачу";
    delBtn.addEventListener("click", () => handlers.onDelete(task.id));

    li.append(checkbox, span, delBtn);
    return li;
}
export function showFormError(message) {
    document.getElementById("form-error").textContent = message;
}

export function clearFormError() {
    document.getElementById("form-error").textContent = "";
}
export function resetForm() {
    const input = document.getElementById("task-input");
    input.value = "";
    input.focus();
}
