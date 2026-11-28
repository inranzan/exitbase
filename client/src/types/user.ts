// user and authentication types

export type UserRole = "user" | "admin";

export interface User {
    id: number;
    name: string;
    email: string;
    role: UserRole;
    created_at?: string;
    updated_at?: string;
}

export interface AuthResponse {
    message: string;
    user: User;
    token: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface SignupCredentials {
    name: string;
    email: string;
    password: string;
    role?: UserRole;
}

export interface UsersResponse {
    message: string;
    users: User[];
    count: number;
}
