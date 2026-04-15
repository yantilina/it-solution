import { api } from "./axios";

export type UserFormData = {
    name: string
    email: string
    phone: string
}

export const getUsers = async () => {
    const response = await api.get('/users')
    return response.data
}

export const getUser = async (id: number) => {
    const response = await api.get(`/users/${id}`)
    return response.data
}

export const createUser = async (data: UserFormData) => {
    const response = await api.post('/users', data)
    return response.data
}

export const updateUser = async (id: number, data: UserFormData) => {
    const response = await api.put(`/users/${id}`, data)
    return response.data

}

export const deleteUser = async (id: number) => {
    const response = await api.delete(`/users/${id}`)
    return response.data
}