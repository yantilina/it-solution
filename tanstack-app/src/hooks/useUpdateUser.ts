import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUser, type UserFormData } from "../api/users.api";

type UpdateUserParams = {
    id: number
    data: UserFormData
}
export function useUpdateUser() {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (params: UpdateUserParams) => updateUser(params.id, params.data),
        onSuccess: (updatedUser) => {
            queryClient.setQueryData(['user', updatedUser.id], updatedUser)
        }
    })
}