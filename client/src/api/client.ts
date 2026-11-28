// base api client configuration

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

export interface RequestOptions extends RequestInit {
    params?: Record<string, string | number>;
}

export class ApiError extends Error {
    statusCode: number;
    details?: string;

    constructor(message: string, statusCode: number, details?: string) {
        super(message);
        this.name = "ApiError";
        this.statusCode = statusCode;
        this.details = details;
    }
}

// perform api request with error handling and auth headers
export const apiClient = async <T>(
    endpoint: string,
    options: RequestOptions = {}
): Promise<T> => {
    const { params, headers, ...restOptions } = options;

    let url = `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;

    if (params) {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                searchParams.append(key, String(value));
            }
        });
        const queryString = searchParams.toString();
        if (queryString) {
            url += `${url.includes("?") ? "&" : "?"}${queryString}`;
        }
    }

    const token = localStorage.getItem("exitbase_token");

    const requestHeaders: Record<string, string> = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...((headers as Record<string, string>) || {}),
    };

    const response = await fetch(url, {
        ...restOptions,
        headers: requestHeaders,
        credentials: "include",
    });

    let data: unknown;
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
        data = await response.json();
    } else {
        data = await response.text();
    }

    if (!response.ok) {
        const errorData = data as {
            error?: string;
            message?: string;
            details?: string;
        };
        const errorMessage =
            errorData?.message ||
            errorData?.error ||
            `request failed with status ${response.status}`;
        throw new ApiError(errorMessage, response.status, errorData?.details);
    }

    return data as T;
};
