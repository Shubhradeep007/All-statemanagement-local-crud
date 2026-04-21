import { useQuery } from "@tanstack/react-query"
import { fetchTask } from "../api/api"
import { useState } from "react"
import { useAddTask, useUpdateTask, useDeleteTask } from "./mutations"

const Todo = () => {

    const [title, setTitle] = useState('')
    const [editingId, setEditingId] = useState(null)

    const { data: tasks, isLoading, isError } = useQuery({
        queryKey: ['tasks'],
        queryFn: fetchTask
    })

    const addMutation = useAddTask(() => setTitle(''))
    const updateMutation = useUpdateTask(() => { setEditingId(null); setTitle('') })
    const deleteMutation = useDeleteTask()

    const handelSubmit = (e: any) => {
        e.preventDefault()
        if (!title.trim()) return;

        if (editingId) {
            updateMutation.mutate({ id: editingId, title });
        } else {
            addMutation.mutate({ title, completed: false });
        }
    }

    const handleEdit = (task: any) => {
        setEditingId(task.id)
        setTitle(task.title)
    }

    if (isLoading) return <div style={{ padding: "20px" }}>Loading tasks...</div>;
    if (isError) return <div style={{ padding: "20px" }}>Error loading tasks.</div>;


    return (
        <>
            <div style={{ maxWidth: '500px', margin: '50px auto', fontFamily: 'sans-serif' }}>
                <h2>Local Storage CRUD App</h2>

                {/* Form for Create / Update */}
                <form onSubmit={handelSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter a task..."
                        style={{ flex: 1, padding: '8px' }}
                        disabled={addMutation.isPending || updateMutation.isPending}
                    />
                    <button type="submit" disabled={addMutation.isPending || updateMutation.isPending}>
                        {editingId ? 'update' : 'add'} 
                    </button>
                    {editingId && (
                        <button type="button" onClick={() => {setEditingId(null); setTitle('')}}>
                            Cancel
                        </button>
                    )}

                </form>

                {/* List for Read / Delete */}
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {tasks?.map((task: any) => (
                        <li key={task.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #ccc' }}>
                            <span>{task.title}</span>
                            <div>
                                <button
                                    onClick={() => handleEdit(task)}
                                    style={{ marginRight: '5px' }}
                                    disabled={deleteMutation.isPending}
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => deleteMutation.mutate(task.id)}
                                    disabled={deleteMutation.isPending}
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                    {tasks?.length === 0 && <p>No tasks found. Add one above!</p>}
                </ul>
            </div>
        </>
    )
}

export default Todo