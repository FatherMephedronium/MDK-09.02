import type { ApiTask, LoadState } from "./types"
import { loadDashboard } from "./api"
import { getErrorMessage } from "./validation"

type Filter = "all" | "active" | "completed"

export class TasksView {
    private state: LoadState<ApiTask[]> = { status: "idle" }
    private filter: Filter = "all"
    private controller: AbortController | null = null

    constructor(
        private statusEl: HTMLElement,
        private listEl: HTMLElement,
        private loadBtn: HTMLButtonElement,
        private filterEl: HTMLSelectElement,
        private reloadBtn: HTMLButtonElement
    ) {
        this.loadBtn.addEventListener("click", () => this.load())
        this.reloadBtn.addEventListener("click", () => this.load())
        this.filterEl.addEventListener("change", () => {
            this.filter = this.filterEl.value as Filter
            this.render()
        })
        this.render()
    }

    private async load(): Promise<void> {
        this.controller?.abort()
        this.controller = new AbortController()

        this.setState({ status: "loading" })

        try {
            const { tasks } = await loadDashboard(this.controller.signal)
            this.setState({ status: "success", data: tasks })
        } catch (error) {
            if (error instanceof Error && error.name === "AbortError") {
                return
            }
            this.setState({ status: "error", message: getErrorMessage(error) })
        }
    }

    private setState(next: LoadState<ApiTask[]>): void {
        this.state = next
        this.render()
    }

    private getFiltered(tasks: ApiTask[]): ApiTask[] {
        if (this.filter === "active") {
            return tasks.filter((t) => !t.completed)
        }
        if (this.filter === "completed") {
            return tasks.filter((t) => t.completed)
        }
        return tasks
    }

    private render(): void {
        this.listEl.replaceChildren()
        this.statusEl.textContent = ""

        switch (this.state.status) {
            case "idle":
                this.statusEl.textContent = "Нажмите «Загрузить», чтобы получить список задач."
                break

            case "loading":
                this.statusEl.textContent = "Загрузка…"
                break

            case "error":
                this.statusEl.textContent = `Ошибка: ${this.state.message}`
                break

            case "success": {
                const filtered = this.getFiltered(this.state.data)

                if (this.state.data.length === 0) {
                    this.statusEl.textContent = "Список пуст."
                    break
                }

                if (filtered.length === 0) {
                    this.statusEl.textContent = "Нет задач по выбранному фильтру."
                    break
                }

                const ul = document.createElement("ul")
                ul.className = "task-list"

                for (const task of filtered) {
                    const li = document.createElement("li")
                    li.className = task.completed ? "task done" : "task"

                    const title = document.createElement("span")
                    title.textContent = task.title

                    const meta = document.createElement("small")
                    meta.textContent = ` [user ${task.userId}, id ${task.id}]`

                    li.append(title, meta)
                    ul.append(li)
                }

                this.listEl.append(ul)
                this.statusEl.textContent =
                    `Загружено задач: ${this.state.data.length}, показано: ${filtered.length}`
                break
            }
        }
    }
}