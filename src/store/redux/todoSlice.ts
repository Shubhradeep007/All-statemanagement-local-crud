import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit'
import { toast } from 'sonner'

interface Task {
  id: string
  title: string
  completed: boolean
}

interface TodoState {
  tasks: Task[]
  title: string
  editingId: string | null
  isLoading: boolean
  error: string | null
}

const STORAGE_KEY = "app_tasks"

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))

const initialState: TodoState = {
  tasks: [],
  title: '',
  editingId: null,
  isLoading: false,
  error: null
}

// Async thunks
export const fetchTasks = createAsyncThunk('todo/fetchTasks', async () => {
  await delay()
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
})

export const addTask = createAsyncThunk('todo/addTask', async (title: string) => {
  await delay()
  const data = localStorage.getItem(STORAGE_KEY)
  const tasks = data ? JSON.parse(data) : []
  const newTask = { id: Date.now().toString(), title, completed: false }
  const updatedTasks = [...tasks, newTask]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks))
  return newTask
})

export const updateTask = createAsyncThunk('todo/updateTask', async ({ id, title }: { id: string, title: string }) => {
  await delay()
  const data = localStorage.getItem(STORAGE_KEY)
  const tasks = data ? JSON.parse(data) : []
  const updatedTasks = tasks.map((task: Task) =>
    task.id === id ? { ...task, title } : task
  )
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks))
  return { id, title }
})

export const deleteTask = createAsyncThunk('todo/deleteTask', async (id: string) => {
  await delay()
  const data = localStorage.getItem(STORAGE_KEY)
  const tasks = data ? JSON.parse(data) : []
  const updatedTasks = tasks.filter((task: Task) => task.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks))
  return id
})

const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    setTitle: (state, action: PayloadAction<string>) => {
      state.title = action.payload
    },
    setEditingId: (state, action: PayloadAction<string | null>) => {
      state.editingId = action.payload
    },
    startEdit: (state, action: PayloadAction<Task>) => {
      state.editingId = action.payload.id
      state.title = action.payload.title
    },
    cancelEdit: (state) => {
      state.editingId = null
      state.title = ''
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch tasks
      .addCase(fetchTasks.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.tasks = action.payload
        state.isLoading = false
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message || 'Failed to fetch tasks'
      })
      // Add task
      .addCase(addTask.pending, (state) => {
        state.isLoading = true
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload)
        state.title = ''
        state.isLoading = false
        toast.success('Task added!')
      })
      .addCase(addTask.rejected, (state) => {
        state.isLoading = false
        toast.error('Failed to add task')
      })
      // Update task
      .addCase(updateTask.pending, (state) => {
        state.isLoading = true
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex(task => task.id === action.payload.id)
        if (index !== -1) {
          state.tasks[index].title = action.payload.title
        }
        state.editingId = null
        state.title = ''
        state.isLoading = false
        toast.success('Task updated!')
      })
      .addCase(updateTask.rejected, (state) => {
        state.isLoading = false
        toast.error('Failed to update task')
      })
      // Delete task
      .addCase(deleteTask.pending, (state) => {
        state.isLoading = true
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter(task => task.id !== action.payload)
        state.isLoading = false
        toast.error('Task deleted!')
      })
      .addCase(deleteTask.rejected, (state) => {
        state.isLoading = false
        toast.error('Failed to delete task')
      })
  }
})

export const { setTitle, setEditingId, startEdit, cancelEdit } = todoSlice.actions
export default todoSlice.reducer