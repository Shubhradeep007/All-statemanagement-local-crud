const STORAGE_KEY = "app_tasks"

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))

export const fetchTask = async () => {
    await delay()
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
}

export const addTask = async (newTask: any) => {
    await delay()
    const tasks = await fetchTask()
    const task = {id: Date.now().toString(), ...newTask}
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...tasks, task]))
    return task
}

export const updateTask = async (updatedTask: any) => {
    await delay()
    const tasks = await fetchTask()
    const newTask = tasks.map((t: any) => (t.id === updatedTask.id ? updatedTask : t))
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newTask))
    return updatedTask
}

export const deleteTask = async (id: any) => {
    await delay()
    const tasks = await fetchTask()
    const newTasks = tasks.filter((t: any) => t.id !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks))
    return id
}