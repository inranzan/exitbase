// authentication api calls

import { apiClient } from "./client";
import type {
    AuthResponse,
    LoginCredentials,
    SignupCredentials,
} from "../types/user";

// register user
export const signupUser = async (
    credentials: SignupCredentials
): Promise<AuthResponse> => {
    return apiClient<AuthResponse>("/auth/sign-up", {
        method: "POST",
        body: JSON.stringify(credentials),
    });
};

// login user
export const loginUser = async (
    credentials: LoginCredentials
): Promise<AuthResponse> => {
    return apiClient<AuthResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify(credentials),
    });
};

// logout user
export const logoutUser = async (): Promise<{ message: string }> => {
    return apiClient<{ message: string }>("/auth/logout", {
        method: "POST",
    });
};
