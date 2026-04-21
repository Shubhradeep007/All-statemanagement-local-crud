import React, { createContext, useContext, useReducer, useCallback, type ReactNode } from 'react'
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

type TodoAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'SET_TITLE'; payload: string }
  | { type: 'SET_EDITING_ID'; payload: string | null }
  | { type: 'START_EDIT'; payload: Task }
  | { type: 'CANCEL_EDIT' }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: { id: string; title: string } }
  | { type: 'DELETE_TASK'; payload: string }

const STORAGE_KEY = "app_tasks"

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))

const initialState: TodoState = {
  tasks: [],
  title: '',
  editingId: null,
  isLoading: false,
  error: null
}

function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false }
    case 'SET_TASKS':
      return { ...state, tasks: action.payload, isLoading: false }
    case 'SET_TITLE':
      return { ...state, title: action.payload }
    case 'SET_EDITING_ID':
      return { ...state, editingId: action.payload }
    case 'START_EDIT':
      return { ...state, editingId: action.payload.id, title: action.payload.title }
    case 'CANCEL_EDIT':
      return { ...state, editingId: null, title: '' }
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload], title: '', isLoading: false }
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? { ...task, title: action.payload.title } : task
        ),
        editingId: null,
        title: '',
        isLoading: false
      }
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
        isLoading: false
      }
    default:
      return state
  }
}

interface TodoContextType {
  state: TodoState
  dispatch: React.Dispatch<TodoAction>
  fetchTasks: () => Promise<void>
  addTask: () => Promise<void>
  updateTask: () => Promise<void>
  deleteTask: (id: string) => Promise<void>
}

const TodoContext = createContext<TodoContextType | undefined>(undefined)

export const useTodo = () => {
  const context = useContext(TodoContext)
  if (!context) {
    throw new Error('useTodo must be used within a TodoProvider')
  }
  return context
}

interface TodoProviderProps {
  children: ReactNode
}

export const TodoProvider: React.FC<TodoProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState)

  const fetchTasks = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      await delay()
      const data = localStorage.getItem(STORAGE_KEY)
      const tasks = data ? JSON.parse(data) : []
      dispatch({ type: 'SET_TASKS', payload: tasks })
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to fetch tasks' })
    }
  }, [])

  const addTask = useCallback(async () => {
    if (!state.title.trim()) return

    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      await delay()
      const data = localStorage.getItem(STORAGE_KEY)
      const tasks = data ? JSON.parse(data) : []
      const newTask = { id: Date.now().toString(), title: state.title, completed: false }
      const updatedTasks = [...tasks, newTask]
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks))
      dispatch({ type: 'ADD_TASK', payload: newTask })
      toast.success('Task added!')
    } catch (error) {
      dispatch({ type: 'SET_LOADING', payload: false })
      toast.error('Failed to add task')
    }
  }, [state.title])

  const updateTask = useCallback(async () => {
    if (!state.editingId || !state.title.trim()) return

    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      await delay()
      const data = localStorage.getItem(STORAGE_KEY)
      const tasks = data ? JSON.parse(data) : []
      const updatedTasks = tasks.map((task: Task) =>
        task.id === state.editingId ? { ...task, title: state.title } : task
      )
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks))
      dispatch({ type: 'UPDATE_TASK', payload: { id: state.editingId, title: state.title } })
      toast.success('Task updated!')
    } catch (error) {
      dispatch({ type: 'SET_LOADING', payload: false })
      toast.error('Failed to update task')
    }
  }, [state.editingId, state.title])

  const deleteTask = useCallback(async (id: string) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      await delay()
      const data = localStorage.getItem(STORAGE_KEY)
      const tasks = data ? JSON.parse(data) : []
      const updatedTasks = tasks.filter((task: Task) => task.id !== id)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks))
      dispatch({ type: 'DELETE_TASK', payload: id })
      toast.error('Task deleted!')
    } catch (error) {
      dispatch({ type: 'SET_LOADING', payload: false })
      toast.error('Failed to delete task')
    }
  }, [])

  const value = {
    state,
    dispatch,
    fetchTasks,
    addTask,
    updateTask,
    deleteTask
  }

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>
}