import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createUser, type UserFormData } from "../api/users.api";

export function useCreateUser() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (data: UserFormData) => createUser(data),
        onError: (error) => { console.log(error) },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['users']
            })
        }
    })
}