import { useMutation, useQueryClient } from "@tanstack/react-query"
import { addTask, deleteTask, updateTask } from "../api/api"
import { toast } from "sonner"

export const useAddTask = (onSuccess?: () => void) => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: addTask,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] })
            toast.success('Task added!')
            onSuccess?.()
        }
    })
}

export const useUpdateTask = (onSuccess?: () => void) => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: updateTask,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] })
            toast.success('Task updated!')
            onSuccess?.()
        }
    })
}

export const useDeleteTask = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: deleteTask,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] })
            toast.error('Task deleted!')
        }
    })
}