export interface Address {
    street: string;
    city: string;
    country: string;
    zipCode: string;
}

export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    age: number;
    role: "admin" | "editor" | "viewer";
    address: Address;
    createdAt: string;
    isActive: boolean;
}

export interface UserDTO {
    id: number;
    fullName: string;
    email: string;
    phone: string;
    age: number;
    role: string;
    city: string;
    country: string;
    isActive: boolean;
    memberSince: string;
}

export const mockUsers: User[] = [
    {
        id: 1,
        firstName: "Алексей",
        lastName: "Иванов",
        email: "alexey.ivanov@example.com",
        phone: "+7 900 123-45-67",
        age: 32,
        role: "admin",
        address: {
            street: "ул. Ленина, 12",
            city: "Москва",
            country: "Россия",
            zipCode: "101000",
        },
        createdAt: "2022-03-15T10:30:00Z",
        isActive: true,
    },
    {
        id: 2,
        firstName: "Мария",
        lastName: "Петрова",
        email: "maria.petrova@example.com",
        phone: "+7 911 987-65-43",
        age: 27,
        role: "editor",
        address: {
            street: "пр. Невский, 45",
            city: "Санкт-Петербург",
            country: "Россия",
            zipCode: "190000",
        },
        createdAt: "2023-07-22T08:15:00Z",
        isActive: true,
    },
    {
        id: 3,
        firstName: "Дмитрий",
        lastName: "Сидоров",
        email: "dmitry.sidorov@example.com",
        phone: "+7 922 555-00-11",
        age: 45,
        role: "viewer",
        address: {
            street: "ул. Садовая, 3",
            city: "Казань",
            country: "Россия",
            zipCode: "420000",
        },
        createdAt: "2021-11-01T14:00:00Z",
        isActive: false,
    },
    {
        id: 4,
        firstName: "Анна",
        lastName: "Кузнецова",
        email: "anna.kuznetsova@example.com",
        phone: "+7 933 777-22-88",
        age: 30,
        role: "editor",
        address: {
            street: "ул. Пушкина, 7",
            city: "Новосибирск",
            country: "Россия",
            zipCode: "630000",
        },
        createdAt: "2024-01-10T09:45:00Z",
        isActive: true,
    },
];