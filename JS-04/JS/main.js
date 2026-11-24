import { loadTasks, saveTasks } from "./storage.js";
import { initEvents } from "./events.js";

function start() {
    const tasks = loadTasks();

    initEvents({
        tasks: tasks,
        onChange: (updatedTasks) => saveTasks(updatedTasks),
    });
}

start();