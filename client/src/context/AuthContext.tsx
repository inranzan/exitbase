// authentication state management context

import React, { createContext, useEffect, useState } from "react";
import type { User, LoginCredentials, SignupCredentials } from "../types/user";
import { loginUser, signupUser, logoutUser } from "../api/auth";
import { getCurrentUserProfile } from "../api/users";
import { safeLocalStorage } from "../utils/storage";
export { useAuth } from "../hooks/useAuth";

export interface AuthContextType {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (credentials: LoginCredentials) => Promise<void>;
    signup: (credentials: SignupCredentials) => Promise<void>;
    logout: () => Promise<void>;
    refreshUser: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(
    undefined
);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [user, setUser] = useState<User | null>(() => {
        const savedUser = safeLocalStorage.getItem("exitbase_user");
        if (savedUser) {
            try {
                return JSON.parse(savedUser);
            } catch {
                return null;
            }
        }
        return null;
    });

    const [token, setToken] = useState<string | null>(() => {
        return safeLocalStorage.getItem("exitbase_token");
    });

    const [isLoading, setIsLoading] = useState<boolean>(() => {
        return !!safeLocalStorage.getItem("exitbase_token");
    });

    // fetch current user info on mount
    const refreshUser = async () => {
        const storedToken = safeLocalStorage.getItem("exitbase_token");
        if (!storedToken) {
            setUser(null);
            setIsLoading(false);
            return;
        }

        try {
            const data = await getCurrentUserProfile();
            if (data?.user) {
                setUser(data.user);
                safeLocalStorage.setItem(
                    "exitbase_user",
                    JSON.stringify(data.user)
                );
            }
        } catch {
            safeLocalStorage.removeItem("exitbase_token");
            safeLocalStorage.removeItem("exitbase_user");
            setUser(null);
            setToken(null);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        let active = true;
        const storedToken = safeLocalStorage.getItem("exitbase_token");
        if (!storedToken) return;

        getCurrentUserProfile()
            .then(data => {
                if (active && data?.user) {
                    setUser(data.user);
                    safeLocalStorage.setItem(
                        "exitbase_user",
                        JSON.stringify(data.user)
                    );
                }
            })
            .catch(() => {
                if (active) {
                    safeLocalStorage.removeItem("exitbase_token");
                    safeLocalStorage.removeItem("exitbase_user");
                    setUser(null);
                    setToken(null);
                }
            })
            .finally(() => {
                if (active) {
                    setIsLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, []);

    // handle user login
    const login = async (credentials: LoginCredentials) => {
        const response = await loginUser(credentials);
        if (response.token && response.user) {
            safeLocalStorage.setItem("exitbase_token", response.token);
            safeLocalStorage.setItem(
                "exitbase_user",
                JSON.stringify(response.user)
            );
            setToken(response.token);
            setUser(response.user);
        }
    };

    // handle user signup
    const signup = async (credentials: SignupCredentials) => {
        const response = await signupUser(credentials);
        if (response.token && response.user) {
            safeLocalStorage.setItem("exitbase_token", response.token);
            safeLocalStorage.setItem(
                "exitbase_user",
                JSON.stringify(response.user)
            );
            setToken(response.token);
            setUser(response.user);
        }
    };

    // handle user logout
    const logout = async () => {
        try {
            await logoutUser();
        } catch {
            // clear state regardless
        } finally {
            safeLocalStorage.removeItem("exitbase_token");
            safeLocalStorage.removeItem("exitbase_user");
            setToken(null);
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isAuthenticated: !!user,
                isLoading,
                login,
                signup,
                logout,
                refreshUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
