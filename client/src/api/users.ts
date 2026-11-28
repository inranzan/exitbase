// users api calls

import { apiClient } from "./client";
import type { User, UsersResponse } from "../types/user";

// get current user profile
export const getCurrentUserProfile = async (): Promise<{ user: User }> => {
    return apiClient<{ user: User }>("/users/me", {
        method: "GET",
    });
};

// get all users
export const getAllUsers = async (): Promise<UsersResponse> => {
    return apiClient<UsersResponse>("/users", {
        method: "GET",
    });
};

// get user by id
export const getUserById = async (id: number): Promise<{ user: User }> => {
    return apiClient<{ user: User }>(`/users/${id}`, {
        method: "GET",
    });
};

// update user profile
export const updateUserProfile = async (
    id: number,
    data: { name?: string; email?: string; password?: string }
): Promise<{ message: string; user: User }> => {
    return apiClient<{ message: string; user: User }>(`/users/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
    });
};

// delete user account
export const deleteUserAccount = async (
    id: number
): Promise<{ message: string }> => {
    return apiClient<{ message: string }>(`/users/${id}`, {
        method: "DELETE",
    });
};
