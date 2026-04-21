

import './App.css'
import { useState } from 'react'
import { Provider } from 'react-redux'
import { store } from './store/redux/store'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import Todo from './todo/Todo'
import TodoRedux from './todo/TodoRedux'
import { TodoProvider } from './store/context/TodoContext'
import TodoContextComponent from './todo/TodoContext'

type Implementation = 'react-query' | 'redux' | 'context'

function App() {
  const [implementation, setImplementation] = useState<Implementation>('react-query')
  const [queryClient] = useState(() => new QueryClient())

  const renderTodo = () => {
    switch (implementation) {
      case 'react-query':
        return (
          <QueryClientProvider client={queryClient}>
            <Todo />
            <Toaster position="top-right" richColors />
          </QueryClientProvider>
        )
      case 'redux':
        return (
          <Provider store={store}>
            <TodoRedux />
            <Toaster position="top-right" richColors />
          </Provider>
        )
      case 'context':
        return (
          <TodoProvider>
            <TodoContextComponent />
            <Toaster position="top-right" richColors />
          </TodoProvider>
        )
      default:
        return (
          <QueryClientProvider client={queryClient}>
            <Todo />
            <Toaster position="top-right" richColors />
          </QueryClientProvider>
        )
    }
  }

  return (
    <>
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h1>State Management Comparison</h1>
        <div style={{ marginBottom: '20px' }}>
          <button onClick={() => setImplementation('react-query')} style={{ margin: '0 5px' }}>
            React Query + useState
          </button>
          <button onClick={() => setImplementation('redux')} style={{ margin: '0 5px' }}>
            Redux Toolkit
          </button>
          <button onClick={() => setImplementation('context')} style={{ margin: '0 5px' }}>
            Context API
          </button>
        </div>
        <p><strong>Current: {implementation.toUpperCase()}</strong></p>
      </div>
      {renderTodo()}
    </>
  )
}

export default App

