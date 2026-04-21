import React from 'react'
import { useTodo } from '../store/context/TodoContext'

const TodoContextComponent = () => {
  const { state, dispatch, fetchTasks, addTask, updateTask, deleteTask } = useTodo()
  const { tasks, title, editingId, isLoading, error } = state

  React.useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingId) {
      updateTask()
    } else {
      addTask()
    }
  }

  if (isLoading && tasks.length === 0) {
    return <div style={{ padding: "20px" }}>Loading tasks...</div>
  }

  if (error) {
    return <div style={{ padding: "20px" }}>Error: {error}</div>
  }

  return (
    <div style={{ maxWidth: '500px', margin: '50px auto', fontFamily: 'sans-serif' }}>
      <h2>Local Storage CRUD App (Context API)</h2>

      {/* Form for Create / Update */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          value={title}
          onChange={(e) => dispatch({ type: 'SET_TITLE', payload: e.target.value })}
          placeholder="Enter a task..."
          style={{ flex: 1, padding: '8px' }}
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading}>
          {editingId ? 'update' : 'add'}
        </button>
        {editingId && (
          <button type="button" onClick={() => dispatch({ type: 'CANCEL_EDIT' })}>
            Cancel
          </button>
        )}
      </form>

      {/* List for Read / Delete */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map((task) => (
          <li key={task.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #ccc' }}>
            <span>{task.title}</span>
            <div>
              <button
                onClick={() => dispatch({ type: 'START_EDIT', payload: task })}
                style={{ marginRight: '5px' }}
                disabled={isLoading}
              >
                Edit
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                disabled={isLoading}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
        {tasks.length === 0 && <p>No tasks found. Add one above!</p>}
      </ul>
    </div>
  )
}

export default TodoContextComponent