import { validateTitle, createTask } from "./data.js";
import { render, showFormError, clearFormError, resetForm } from "./render.js";

export function initEvents({ tasks, onChange }) {
    let currentTasks = tasks;
    let currentFilter = "all";

    function update() {
        render(currentTasks, currentFilter, handlers);
    }

    function commit(newTasks) {
        currentTasks = newTasks;
        onChange(currentTasks);
        update();
    }

    function addTask(rawText) {
        const result = validateTitle(rawText);
        if (!result.ok) {
            showFormError(result.message);
            return;
        }
        clearFormError();
        resetForm();
        commit([...currentTasks, createTask(result.text)]);
    }

    function toggleTask(id) {
        commit(
            currentTasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
        );
    }

    function deleteTask(id) {
        commit(currentTasks.filter((t) => t.id !== id));
    }

    function setFilter(filter) {
        currentFilter = filter;
        update();
    }

    const handlers = { onToggle: toggleTask, onDelete: deleteTask };


    const form = document.getElementById("task-form");
    const input = document.getElementById("task-input");

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        addTask(input.value);
    });

    input.addEventListener("input", clearFormError);

    document.querySelectorAll(".filter").forEach((btn) => {
        btn.addEventListener("click", () => setFilter(btn.dataset.filter));
    });

    update();
}