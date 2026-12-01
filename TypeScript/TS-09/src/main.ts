import { TasksView } from "./state"

const statusEl = document.getElementById("status") as HTMLElement
const listEl = document.getElementById("list") as HTMLElement
const loadBtn = document.getElementById("load") as HTMLButtonElement
const reloadBtn = document.getElementById("reload") as HTMLButtonElement
const filterEl = document.getElementById("filter") as HTMLSelectElement

new TasksView(statusEl, listEl, loadBtn, filterEl, reloadBtn)