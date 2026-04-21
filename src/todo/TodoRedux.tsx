import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { type RootState, type AppDispatch } from '../store/redux/store'
import { fetchTasks, addTask, updateTask, deleteTask, setTitle, startEdit, cancelEdit } from '../store/redux/todoSlice'

const TodoRedux = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { tasks, title, editingId, isLoading, error } = useSelector((state: RootState) => state.todo)

  React.useEffect(() => {
    dispatch(fetchTasks())
  }, [dispatch])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    if (editingId) {
      dispatch(updateTask({ id: editingId, title }))
    } else {
      dispatch(addTask(title))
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
      <h2>Local Storage CRUD App (Redux Toolkit)</h2>

      {/* Form for Create / Update */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          value={title}
          onChange={(e) => dispatch(setTitle(e.target.value))}
          placeholder="Enter a task..."
          style={{ flex: 1, padding: '8px' }}
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading}>
          {editingId ? 'update' : 'add'}
        </button>
        {editingId && (
          <button type="button" onClick={() => dispatch(cancelEdit())}>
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
                onClick={() => dispatch(startEdit(task))}
                style={{ marginRight: '5px' }}
                disabled={isLoading}
              >
                Edit
              </button>
              <button
                onClick={() => dispatch(deleteTask(task.id))}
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

export default TodoRedux